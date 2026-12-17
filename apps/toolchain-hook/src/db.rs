use rusqlite::{params, Connection, OpenFlags};
use std::collections::{HashMap, HashSet};

#[allow(dead_code)]
pub const SCHEMA_SQL: &str = "\
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT); \
CREATE TABLE IF NOT EXISTS records (\
id TEXT PRIMARY KEY, name TEXT, kind TEXT, aliases_json TEXT, license_spdx TEXT, \
lifecycle_status TEXT, software_status TEXT, max_cvss REAL, pinned_version TEXT, \
eol_majors_json TEXT, npm_package TEXT, pypi_package TEXT, advisories_json TEXT, \
crates_crate TEXT, alternatives_json TEXT); \
CREATE TABLE IF NOT EXISTS lookup_keys (key TEXT NOT NULL, record_id TEXT NOT NULL); \
CREATE INDEX IF NOT EXISTS idx_lookup_keys_key ON lookup_keys(key);";

#[allow(dead_code)]
#[derive(Debug, Clone)]
pub struct Record {
    pub id: String,
    pub name: String,
    pub kind: String,
    pub aliases: Vec<String>,
    pub license_spdx: Option<String>,
    pub lifecycle_status: Option<String>,
    pub software_status: Option<String>,
    pub max_cvss: Option<f64>,
    pub pinned_version: Option<String>,
    pub eol_majors: Vec<String>,
    pub npm_package: Option<String>,
    pub pypi_package: Option<String>,
    pub advisories_json: Option<String>,
    pub crates_crate: Option<String>,
    pub alternatives: Vec<String>,
}

pub struct FirewallDb {
    pub records: Vec<Record>,
    pub meta: HashMap<String, String>,
    conn: Option<Connection>,
    has_lookup_keys: bool,
    has_extra_cols: bool,
}

fn read_record_row(row: &rusqlite::Row<'_>, has_extra_cols: bool) -> rusqlite::Result<Record> {
    let aliases_raw = row.get::<_, Option<String>>(3)?;
    let eol_raw = row.get::<_, Option<String>>(9)?;
    let crates_crate = if has_extra_cols {
        row.get::<_, Option<String>>(13)?
    } else {
        None
    };
    let alternatives_raw = if has_extra_cols {
        row.get::<_, Option<String>>(14)?
    } else {
        None
    };
    Ok(Record {
        id: row.get::<_, Option<String>>(0)?.unwrap_or_default(),
        name: row.get::<_, Option<String>>(1)?.unwrap_or_default(),
        kind: row.get::<_, Option<String>>(2)?.unwrap_or_default(),
        aliases: parse_json_vec(&aliases_raw),
        license_spdx: row.get::<_, Option<String>>(4)?,
        lifecycle_status: row.get::<_, Option<String>>(5)?,
        software_status: row.get::<_, Option<String>>(6)?,
        max_cvss: row.get::<_, Option<f64>>(7)?,
        pinned_version: row.get::<_, Option<String>>(8)?,
        eol_majors: parse_json_vec(&eol_raw),
        npm_package: row.get::<_, Option<String>>(10)?,
        pypi_package: row.get::<_, Option<String>>(11)?,
        advisories_json: row.get::<_, Option<String>>(12)?,
        crates_crate,
        alternatives: parse_json_vec(&alternatives_raw),
    })
}

fn table_has_column(conn: &Connection, table: &str, col: &str) -> bool {
    let sql = format!("PRAGMA table_info({table})");
    let Ok(mut stmt) = conn.prepare(&sql) else {
        return false;
    };
    let Ok(rows) = stmt.query_map([], |r| r.get::<_, String>(1)) else {
        return false;
    };
    let found = rows.flatten().any(|name| name == col);
    found
}

fn table_exists(conn: &Connection, table: &str) -> bool {
    conn.query_row(
        "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?1 LIMIT 1",
        params![table],
        |_| Ok(()),
    )
    .is_ok()
}

fn load_meta(conn: &Connection) -> Result<HashMap<String, String>, String> {
    let mut meta = HashMap::new();
    let mut stmt = conn
        .prepare("SELECT key, value FROM meta")
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok((row.get::<_, String>(0)?, row.get::<_, Option<String>>(1)?))
        })
        .map_err(|e| e.to_string())?;
    for row in rows {
        let (k, v) = row.map_err(|e| e.to_string())?;
        meta.insert(k, v.unwrap_or_default());
    }
    Ok(meta)
}

const SELECT_COLS_V1: &str = "id, name, kind, aliases_json, license_spdx, lifecycle_status, \
    software_status, max_cvss, pinned_version, eol_majors_json, npm_package, pypi_package, \
    advisories_json";
const SELECT_COLS_V2: &str = "id, name, kind, aliases_json, license_spdx, lifecycle_status, \
    software_status, max_cvss, pinned_version, eol_majors_json, npm_package, pypi_package, \
    advisories_json, crates_crate, alternatives_json";

impl FirewallDb {
    /// Open firewall DB in fast indexed read-only mode (skips loading all 3,230 records
    /// into RAM when `lookup_keys` exists -> <2ms point lookups).
    pub fn open_indexed(path: &str) -> Result<Self, String> {
        let flags = OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX;
        let conn = Connection::open_with_flags(path, flags)
            .map_err(|e| format!("open {path}: {e}"))?;
        let _ = conn.pragma_update(None, "query_only", true);
        let _ = conn.pragma_update(None, "mmap_size", 4_194_304i64);
        let meta = load_meta(&conn)?;
        let has_lookup_keys = table_exists(&conn, "lookup_keys");
        let has_extra_cols = table_has_column(&conn, "records", "crates_crate");
        if has_lookup_keys {
            return Ok(Self {
                records: Vec::new(),
                meta,
                conn: Some(conn),
                has_lookup_keys: true,
                has_extra_cols,
            });
        }
        let loaded = Self::load(&conn)?;
        Ok(Self {
            records: loaded.records,
            meta: loaded.meta,
            conn: Some(conn),
            has_lookup_keys: false,
            has_extra_cols,
        })
    }

    /// Open firewall DB and eagerly load `records` (backward-compatible with callers
    /// accessing `db.records` directly).
    #[allow(dead_code)]
    pub fn open(path: &str) -> Result<Self, String> {
        let flags = OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX;
        let conn = Connection::open_with_flags(path, flags)
            .map_err(|e| format!("open {path}: {e}"))?;
        let _ = conn.pragma_update(None, "query_only", true);
        let loaded = Self::load(&conn)?;
        let has_lookup_keys = table_exists(&conn, "lookup_keys");
        Ok(Self {
            records: loaded.records,
            meta: loaded.meta,
            conn: Some(conn),
            has_lookup_keys,
            has_extra_cols: loaded.has_extra_cols,
        })
    }

    /// Eagerly load all records from an open connection (used by unit tests & legacy DBs).
    pub fn load(conn: &Connection) -> Result<Self, String> {
        let meta = load_meta(conn)?;
        let has_extra_cols = table_has_column(conn, "records", "crates_crate");
        let cols = if has_extra_cols {
            SELECT_COLS_V2
        } else {
            SELECT_COLS_V1
        };
        let mut stmt = conn
            .prepare(&format!("SELECT {cols} FROM records"))
            .map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map([], |row| read_record_row(row, has_extra_cols))
            .map_err(|e| e.to_string())?;
        let mut records = Vec::new();
        for row in rows {
            records.push(row.map_err(|e| e.to_string())?);
        }
        Ok(Self {
            records,
            meta,
            conn: None,
            has_lookup_keys: false,
            has_extra_cols,
        })
    }

    pub fn is_indexed(&self) -> bool {
        self.has_lookup_keys && self.conn.is_some()
    }

    /// Indexed point lookup by exact record ID (O(log N)).
    pub fn lookup_by_id(&self, id: &str) -> Option<Record> {
        let conn = self.conn.as_ref()?;
        let cols = if self.has_extra_cols {
            SELECT_COLS_V2
        } else {
            SELECT_COLS_V1
        };
        let sql = format!("SELECT {cols} FROM records WHERE id = ?1 LIMIT 1");
        let mut stmt = conn.prepare_cached(&sql).ok()?;
        stmt.query_row(params![id], |row| read_record_row(row, self.has_extra_cols))
            .ok()
    }

    /// Indexed point lookup by normalized key(s) in `lookup_keys` (O(log N)).
    pub fn lookup_by_keys(&self, keys: &[String]) -> Vec<Record> {
        let Some(conn) = self.conn.as_ref() else {
            return Vec::new();
        };
        let cols = if self.has_extra_cols {
            SELECT_COLS_V2
        } else {
            SELECT_COLS_V1
        };
        let sql = format!(
            "SELECT r.id, r.name, r.kind, r.aliases_json, r.license_spdx, r.lifecycle_status, \
             r.software_status, r.max_cvss, r.pinned_version, r.eol_majors_json, r.npm_package, \
             r.pypi_package, r.advisories_json{} \
             FROM lookup_keys k JOIN records r ON r.id = k.record_id WHERE k.key = ?1",
            if self.has_extra_cols {
                ", r.crates_crate, r.alternatives_json"
            } else {
                ""
            }
        );
        let _ = cols;
        let Ok(mut stmt) = conn.prepare_cached(&sql) else {
            return Vec::new();
        };
        let mut seen = HashSet::new();
        let mut out = Vec::new();
        for key in keys {
            if let Ok(rows) = stmt.query_map(params![key], |row| {
                read_record_row(row, self.has_extra_cols)
            }) {
                for rec in rows.flatten() {
                    if seen.insert(rec.id.clone()) {
                        out.push(rec);
                    }
                }
            }
        }
        out
    }

    pub fn meta_get(&self, key: &str) -> Option<&str> {
        self.meta.get(key).map(|s| s.as_str())
    }

    /// Fast indexed search directly over SQLite (`lookup_keys` + `records`), <3 ms.
    #[allow(dead_code)]
    pub fn search_records(&self, query: &str, kind: Option<&str>, limit: usize) -> Vec<Record> {
        let q = query.trim().to_lowercase();
        if q.is_empty() {
            return Vec::new();
        }
        let max_n = limit.clamp(1, 50);
        let Some(conn) = &self.conn else {
            return self
                .records
                .iter()
                .filter(|r| {
                    kind.map(|k| r.kind.eq_ignore_ascii_case(k)).unwrap_or(true)
                        && (r.name.to_lowercase().contains(&q)
                            || r.id.to_lowercase().contains(&q)
                            || r.aliases.iter().any(|a| a.to_lowercase().contains(&q)))
                })
                .take(max_n)
                .cloned()
                .collect();
        };
        let extra = if self.has_extra_cols {
            ", r.crates_crate, r.alternatives_json"
        } else {
            ""
        };
        let prefix = format!("{q}%");
        let contains = format!("%{q}%");
        let kind_filter = kind.map(|s| s.trim().to_lowercase()).filter(|s| !s.is_empty());

        let mut seen = HashSet::new();
        let mut out = Vec::new();

        // 1. Exact & prefix matches via indexed `lookup_keys`
        if self.has_lookup_keys {
            let sql = format!(
                "SELECT DISTINCT r.id, r.name, r.kind, r.aliases_json, r.license_spdx, \
                 r.lifecycle_status, r.software_status, r.max_cvss, r.pinned_version, \
                 r.eol_majors_json, r.npm_package, r.pypi_package, r.advisories_json{extra} \
                 FROM lookup_keys k JOIN records r ON r.id = k.record_id \
                 WHERE k.key LIKE ?1 ORDER BY CASE WHEN k.key = ?2 THEN 0 ELSE 1 END, length(r.name) ASC \
                 LIMIT ?3"
            );
            if let Ok(mut stmt) = conn.prepare_cached(&sql) {
                if let Ok(rows) = stmt.query_map(params![prefix, q, (max_n * 3) as i64], |row| {
                    read_record_row(row, self.has_extra_cols)
                }) {
                    for rec in rows.flatten() {
                        if let Some(ref kf) = kind_filter {
                            if !rec.kind.eq_ignore_ascii_case(kf) {
                                continue;
                            }
                        }
                        if seen.insert(rec.id.clone()) {
                            out.push(rec);
                            if out.len() >= max_n {
                                return out;
                            }
                        }
                    }
                }
            }
        }

        // 2. Fallback substring scan on `records.name` / `aliases_json` / `id`
        if out.len() < max_n {
            let sql = format!(
                "SELECT r.id, r.name, r.kind, r.aliases_json, r.license_spdx, \
                 r.lifecycle_status, r.software_status, r.max_cvss, r.pinned_version, \
                 r.eol_majors_json, r.npm_package, r.pypi_package, r.advisories_json{extra} \
                 FROM records r \
                 WHERE lower(r.name) LIKE ?1 OR lower(r.id) LIKE ?1 OR lower(r.aliases_json) LIKE ?1 \
                 ORDER BY length(r.name) ASC LIMIT ?2"
            );
            if let Ok(mut stmt) = conn.prepare_cached(&sql) {
                if let Ok(rows) = stmt.query_map(params![contains, (max_n * 3) as i64], |row| {
                    read_record_row(row, self.has_extra_cols)
                }) {
                    for rec in rows.flatten() {
                        if let Some(ref kf) = kind_filter {
                            if !rec.kind.eq_ignore_ascii_case(kf) {
                                continue;
                            }
                        }
                        if seen.insert(rec.id.clone()) {
                            out.push(rec);
                            if out.len() >= max_n {
                                break;
                            }
                        }
                    }
                }
            }
        }
        out
    }
}

fn parse_json_vec(raw: &Option<String>) -> Vec<String> {
    raw.as_deref()
        .and_then(|s| serde_json::from_str::<Vec<String>>(s).ok())
        .unwrap_or_default()
}

#[allow(dead_code)]
pub fn create_schema(conn: &Connection) -> Result<(), String> {
    conn.execute_batch(SCHEMA_SQL).map_err(|e| e.to_string())
}

#[allow(dead_code)]
pub fn insert_record(conn: &Connection, r: &Record) -> Result<(), String> {
    conn.execute(
        "INSERT OR REPLACE INTO records (id, name, kind, aliases_json, license_spdx, \
         lifecycle_status, software_status, max_cvss, pinned_version, eol_majors_json, \
         npm_package, pypi_package, advisories_json, crates_crate, alternatives_json) \
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)",
        params![
            r.id,
            r.name,
            r.kind,
            serde_json::to_string(&r.aliases).unwrap_or_else(|_| "[]".into()),
            r.license_spdx,
            r.lifecycle_status,
            r.software_status,
            r.max_cvss,
            r.pinned_version,
            serde_json::to_string(&r.eol_majors).unwrap_or_else(|_| "[]".into()),
            r.npm_package,
            r.pypi_package,
            r.advisories_json,
            r.crates_crate,
            serde_json::to_string(&r.alternatives).unwrap_or_else(|_| "[]".into()),
        ],
    )
    .map_err(|e| e.to_string())?;
    let mut keys = HashSet::new();
    let mut push_key = |v: &str| {
        let k = v.trim().to_lowercase();
        if !k.is_empty() {
            keys.insert(k);
        }
    };
    push_key(&r.id);
    if let Some((_, suffix)) = r.id.split_once(':') {
        push_key(suffix);
    }
    push_key(&r.name);
    for a in &r.aliases {
        push_key(a);
    }
    if let Some(v) = &r.npm_package {
        push_key(v);
    }
    if let Some(v) = &r.pypi_package {
        push_key(v);
    }
    if let Some(v) = &r.crates_crate {
        push_key(v);
    }
    for k in keys {
        let _ = conn.execute(
            "INSERT INTO lookup_keys (key, record_id) VALUES (?1, ?2)",
            params![k, r.id],
        );
    }
    Ok(())
}

#[allow(dead_code)]
pub fn set_meta(conn: &Connection, key: &str, value: &str) -> Result<(), String> {
    conn.execute(
        "INSERT OR REPLACE INTO meta (key, value) VALUES (?1, ?2)",
        params![key, value],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

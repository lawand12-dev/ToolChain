use rusqlite::{params, Connection};
use std::collections::HashMap;

#[allow(dead_code)]
pub const SCHEMA_SQL: &str = "\
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT); \
CREATE TABLE IF NOT EXISTS records (\
id TEXT PRIMARY KEY, name TEXT, kind TEXT, aliases_json TEXT, license_spdx TEXT, \
lifecycle_status TEXT, software_status TEXT, max_cvss REAL, pinned_version TEXT, \
eol_majors_json TEXT, npm_package TEXT, pypi_package TEXT, advisories_json TEXT);";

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
}

pub struct FirewallDb {
    pub records: Vec<Record>,
    pub meta: HashMap<String, String>,
}

impl FirewallDb {
    pub fn open(path: &str) -> Result<Self, String> {
        let conn = Connection::open(path).map_err(|e| format!("open {path}: {e}"))?;
        Self::load(&conn)
    }

    pub fn load(conn: &Connection) -> Result<Self, String> {
        let mut meta = HashMap::new();
        {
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
        }
        let mut stmt = conn
            .prepare(
                "SELECT id, name, kind, aliases_json, license_spdx, lifecycle_status, \
                 software_status, max_cvss, pinned_version, eol_majors_json, npm_package, \
                 pypi_package, advisories_json FROM records",
            )
            .map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map([], |row| {
                let aliases_raw = row.get::<_, Option<String>>(3)?;
                let eol_raw = row.get::<_, Option<String>>(9)?;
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
                })
            })
            .map_err(|e| e.to_string())?;
        let mut records = Vec::new();
        for row in rows {
            records.push(row.map_err(|e| e.to_string())?);
        }
        Ok(Self { records, meta })
    }

    pub fn meta_get(&self, key: &str) -> Option<&str> {
        self.meta.get(key).map(|s| s.as_str())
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
         npm_package, pypi_package, advisories_json) \
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)",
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
        ],
    )
    .map_err(|e| e.to_string())?;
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

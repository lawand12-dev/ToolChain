#!/usr/bin/env node
/**
 * generate-categories.js
 *
 * Generates data/categories/registry.json from the markdown category files
 * in data/categories/<group>/<slug>.md.
 *
 * Workflow:
 *   1. Edit markdown files in data/categories/<group>/<slug>.md
 *   2. Run: node scripts/generate-categories.js
 *   3. Commit the updated registry.json
 *
 * Each markdown file must have YAML frontmatter with:
 *   slug, label, description, applies_to (array), group, color, examples (array)
 */

const fs = require("node:fs");
const path = require("node:path");

const CATEGORIES_DIR = "data/categories";
const OUTPUT_FILE = "data/categories/registry.json";

const groups = {};

// Read all markdown files recursively
function readCategoryFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const categories = {};

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Subdirectory = group name
      const groupName = entry.name;
      const groupCats = readCategoryFiles(fullPath);
      groups[groupName] = Object.keys(groupCats);
      Object.assign(categories, groupCats);
    } else if (
      entry.name.endsWith(".md") &&
      entry.name !== "README.md" &&
      entry.name !== "TEMPLATE.md"
    ) {
      const content = fs.readFileSync(fullPath, "utf8");
      const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);

      if (!frontmatterMatch) {
        console.warn(`Skipping ${fullPath}: no YAML frontmatter found`);
        continue;
      }

      const fm = parseFrontmatter(frontmatterMatch[1]);
      categories[fm.slug] = {
        label: fm.label,
        description: fm.description,
        applies_to: Array.isArray(fm.applies_to)
          ? [
              ...new Set(
                fm.applies_to.map((k) => (k === "tool" || k === "service" ? "developer_tool" : k)),
              ),
            ]
          : fm.applies_to,
        group: fm.group,
        color: fm.color,
        examples: fm.examples,
      };
    }
  }

  return categories;
}

function parseFrontmatter(fm) {
  const result = {};
  const lines = fm.split("\n");

  for (const line of lines) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const key = line.substring(0, colonIdx).trim();
    const value = line.substring(colonIdx + 1).trim();

    if (key === "applies_to" || key === "examples") {
      // Parse JSON array
      try {
        result[key] = JSON.parse(value);
      } catch (e) {
        // Fallback: simple comma-split
        result[key] = value
          .replace(/[\[\]"]/g, "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
    } else if (key === "description") {
      // Remove surrounding quotes
      result[key] = value.replace(/^"(.*)"$/, "$1");
    } else {
      result[key] = value;
    }
  }

  return result;
}

function buildGroupDefs(categoryList) {
  const groupDefs = {};
  const groupOrder = [
    "testing-quality",
    "build-package",
    "database-data",
    "api-service",
    "ai-ml-agents",
    "web-frontend",
    "web-backend",
    "full-stack",
    "mobile-desktop",
    "languages-runtimes",
    "security-identity",
    "payments-billing",
    "observability",
    "content-cms",
    "communication",
    "devops-infrastructure",
    "ecommerce",
    "business-model",
  ];

  const groupLabels = {
    "testing-quality": "Testing & Quality",
    "build-package": "Build & Package",
    "database-data": "Databases & Data",
    "api-service": "API & Integration",
    "ai-ml-agents": "AI, ML & Agents",
    "web-frontend": "Web Frontend",
    "web-backend": "Web Backend",
    "full-stack": "Full-Stack",
    "mobile-desktop": "Mobile & Desktop",
    "languages-runtimes": "Languages & Runtimes",
    "security-identity": "Security & Identity",
    "payments-billing": "Payments & Billing",
    observability: "Observability",
    "content-cms": "Content & CMS",
    communication: "Communication",
    "devops-infrastructure": "DevOps & Infrastructure",
    ecommerce: "E-commerce",
    "business-model": "Business Model",
  };

  for (const [groupKey, catSlugs] of Object.entries(categoryList)) {
    groupDefs[groupKey] = {
      label: groupLabels[groupKey] || groupKey,
      order: groupOrder.indexOf(groupKey) + 1,
    };
  }

  return groupDefs;
}

const categories = readCategoryFiles(CATEGORIES_DIR);
const groupDefs = buildGroupDefs(groups);

const registry = {
  $schema: "../../../packages/catalog-schema/resource.schema.json",
  version: "2.0.0",
  title: "Catalog category registry",
  description:
    "Master definitions for all valid categories used across catalog entries. Categories are tags applied to records for browsing, filtering, and grouping. A record may belong to multiple categories; primary_category selects the default badge and sort group.",
  categories: categories,
  groups: groupDefs,
  serving_rules: {
    multi_category: true,
    description:
      "A record may belong to multiple categories. primary_category selects the badge color and default sort group.",
    url_filter:
      "Multiple category query params use OR logic: ?category=test-runner&category=linter shows tools matching either.",
    frontend:
      "Show primary_category as a colored badge on result rows. Show all categories as clickable tags on detail pages.",
    per_kind_max: 8,
    total_max: 60,
  },
};

fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(registry, null, 2)}\n`);
console.log(
  `Generated ${OUTPUT_FILE} with ${Object.keys(categories).length} categories across ${Object.keys(groupDefs).length} groups`,
);

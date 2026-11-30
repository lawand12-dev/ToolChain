#!/usr/bin/env node
/**
 * add-category.js
 *
 * Interactive script to add a new category.
 *
 * Usage:
 *   node scripts/add-category.js
 *
 * It will prompt you for all required fields, create the markdown file,
 * and run the regeneration script automatically.
 */

const fs = require("node:fs");
const path = require("node:path");
const readline = require("node:readline");

const CATEGORIES_DIR = "data/categories";

const VALID_KINDS = [
  "language",
  "framework",
  "library",
  "mcp_server",
  "agent_skill",
  "plugin",
  "developer_tool",
  "repository",
  "stack_recipe",
];

const VALID_GROUPS = [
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

const GROUP_LABELS = {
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

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(q) {
  return new Promise((resolve) => rl.question(q, resolve));
}

function validateSlug(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

function validateColor(color) {
  return /^#[0-9A-Fa-f]{6}$/.test(color);
}

function parseArray(input) {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function main() {
  console.log("\n=== Add New Category ===\n");

  // Slug
  let slug = "";
  while (!validateSlug(slug)) {
    slug = await question("Slug (kebab-case, e.g. test-runner): ");
    if (!validateSlug(slug)) {
      console.log("  ✗ Invalid slug. Use lowercase letters, numbers, and hyphens only.");
    }
  }

  // Check if already exists
  const existingGlob = path.join(CATEGORIES_DIR, "**", `${slug}.md`);
  const existing = [];
  function checkDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        checkDir(fullPath);
      } else if (entry.name === `${slug}.md` && entry.name !== "TEMPLATE.md") {
        existing.push(fullPath);
      }
    }
  }
  checkDir(CATEGORIES_DIR);
  if (existing.length > 0) {
    console.log(`\n✗ Category already exists at: ${existing.join(", ")}`);
    process.exit(1);
  }

  // Label
  const label = await question("Label (e.g. Test Runner): ").trim();

  // Description
  const description = await question("Description (one sentence): ").trim();

  // Applies to
  console.log(`\nValid kinds: ${VALID_KINDS.join(", ")}`);
  let appliesTo = [];
  while (appliesTo.length === 0) {
    const input = await question("Applies to (comma-separated kinds): ");
    appliesTo = parseArray(input).filter((s) => VALID_KINDS.includes(s));
    if (appliesTo.length === 0) {
      console.log("  ✗ Please enter at least one valid kind.");
    }
  }

  // Group
  console.log("\nValid groups:");
  VALID_GROUPS.forEach((g, i) => {
    console.log(`  ${i + 1}. ${GROUP_LABELS[g]} (${g})`);
  });
  let group = "";
  while (!VALID_GROUPS.includes(group)) {
    group = await question("Group name (e.g. testing-quality): ").trim();
    if (!VALID_GROUPS.includes(group)) {
      console.log("  ✗ Invalid group. Choose from the list above.");
    }
  }

  // Color
  let color = "";
  while (!validateColor(color)) {
    color = await question("Color (hex, e.g. #176B54): ");
    if (!validateColor(color)) {
      console.log("  ✗ Invalid color. Use hex format like #176B54.");
    }
  }

  // Examples
  const examplesInput = await question("Examples (comma-separated tool names): ");
  const examples = parseArray(examplesInput);

  // Build frontmatter
  const frontmatter = [
    "---",
    `slug: ${slug}`,
    `label: ${label}`,
    `description: "${description}"`,
    `applies_to: ${JSON.stringify(appliesTo)}`,
    `group: ${group}`,
    `color: ${color}`,
    `examples: ${JSON.stringify(examples)}`,
    "---",
    "",
    `# ${label}`,
    "",
    description,
    "",
    "## Applies To",
    "",
    appliesTo.map((t) => `- ${t}`).join("\n"),
    "",
    "## Examples",
    "",
    examples.map((e) => `- ${e}`).join("\n"),
    "",
    "## Group",
    "",
    `- ${GROUP_LABELS[group]}`,
    "",
  ].join("\n");

  // Write file
  const groupDir = path.join(CATEGORIES_DIR, group);
  fs.mkdirSync(groupDir, { recursive: true });
  const filePath = path.join(groupDir, `${slug}.md`);
  fs.writeFileSync(filePath, frontmatter);

  console.log(`\n✓ Created: ${filePath}`);

  // Run regeneration
  const { execSync } = require("node:child_process");
  try {
    execSync("node scripts/generate-categories.js", { stdio: "inherit" });
    console.log("\n✓ Regenerated data/categories/registry.json");
  } catch (e) {
    console.log("\n⚠ Regeneration failed. Run: node scripts/generate-categories.js");
  }

  console.log("\n=== Next Steps ===");
  console.log(`1. Review the new file: ${filePath}`);
  console.log("2. Review data/categories/registry.json");
  console.log("3. Commit both files:");
  console.log(`   git add ${filePath} data/categories/registry.json`);
  console.log(`   git commit -m "feat(categories): add ${slug} category"`);
  console.log("");

  rl.close();
}

main().catch((err) => {
  console.error(err);
  rl.close();
  process.exit(1);
});

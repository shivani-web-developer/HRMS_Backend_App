const fs = require("fs");
const path = require("path");

const SCHEMA_PATH = path.join(__dirname, "schema.prisma");
const MODELS_DIR = path.join(__dirname, "models");

const MARKER = "// === AUTO-GENERATED MODELS (DO NOT EDIT BELOW) ===";

// 1. Read schema
let schemaContent = fs.readFileSync(SCHEMA_PATH, "utf-8");

// 2. Keep ONLY base schema (everything before marker)
if (schemaContent.includes(MARKER)) {
  schemaContent = schemaContent.split(MARKER)[0].trim();
} else {
  throw new Error("❌ Marker not found in schema.prisma");
}

// 3. Read all model files
const models = fs
  .readdirSync(MODELS_DIR)
  .filter(file => file.endsWith(".prisma"))
  .map(file =>
    fs.readFileSync(path.join(MODELS_DIR, file), "utf-8").trim()
  )
  .join("\n\n");

// 4. Rebuild schema
const finalSchema = `
${schemaContent}

${MARKER}

${models}
`.trim();

// 5. Write back
fs.writeFileSync(SCHEMA_PATH, finalSchema);

console.log("✅ schema.prisma rebuilt successfully");

import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const modelsDir = path.join(rootDir, "models");
const outputFile = path.join(rootDir, "models.json");

function walk(dir, relBase = "") {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walk(full, rel));
    } else if (entry.isFile() && /\.glb$/i.test(entry.name)) {
      const stat = fs.statSync(full);
      results.push({
        name: entry.name,
        path: `models/${rel}`,
        size: stat.size,
      });
    }
  }
  return results;
}

const models = walk(modelsDir).sort((a, b) => a.path.localeCompare(b.path, "zh-CN"));
fs.writeFileSync(outputFile, JSON.stringify(models, null, 2) + "\n", "utf8");
console.log(`Generated models.json with ${models.length} model(s).`);

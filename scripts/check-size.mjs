import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const MAX_DIST_GZIP_BYTES = 300 * 1024;
const MAX_SOURCE_LINES = 250;
const SOURCE_DIRS = ["src", "functions", "scripts", "e2e"];

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? walkFiles(fullPath) : [fullPath];
  });
}

function checkDistBudget() {
  const distDir = path.resolve("dist");
  if (!fs.existsSync(distDir)) {
    throw new Error("dist/ does not exist. Run pnpm build first.");
  }
  const files = walkFiles(distDir).filter((f) => /\.(html|js|css)$/i.test(f));
  const totalGzipBytes = files.reduce((sum, filePath) => {
    const content = fs.readFileSync(filePath);
    return sum + zlib.gzipSync(content).byteLength;
  }, 0);
  const kb = (totalGzipBytes / 1024).toFixed(2);
  process.stdout.write(`Compressed dist size: ${kb} KB (limit 300.00 KB)\n`);
  if (totalGzipBytes > MAX_DIST_GZIP_BYTES) {
    throw new Error(`Bundle exceeds 300 KB compressed limit (${kb} KB).`);
  }
}

function checkLineLimits() {
  const violations = [];
  for (const dir of SOURCE_DIRS) {
    for (const filePath of walkFiles(path.resolve(dir))) {
      const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/).length;
      if (lines > MAX_SOURCE_LINES) {
        violations.push(`${filePath}: ${lines} lines`);
      }
    }
  }
  if (violations.length > 0) {
    throw new Error(
      `Files exceed ${MAX_SOURCE_LINES} lines:\n${violations.join("\n")}`,
    );
  }
}

checkDistBudget();
checkLineLimits();

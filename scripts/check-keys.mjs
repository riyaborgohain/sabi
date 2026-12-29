import fs from "node:fs";
import path from "node:path";

const SCAN_DIRS = ["src", "dist"];
const FORBIDDEN_PATTERNS = [
  /DATABASE_URL/,
  /SUPABASE_SERVICE_ROLE/,
  /PAYSTACK_SECRET/,
  /RESEND_API_KEY/,
  /sk_live_[A-Za-z0-9]+/,
  /sk_test_[A-Za-z0-9]+/,
  /postgres(ql)?:\/\//i,
  /file:\.\/dev\.db/,
  /\.dev\.vars/,
];

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? walkFiles(fullPath) : [fullPath];
  });
}

function checkGitignore() {
  const ignorePath = path.resolve(".gitignore");
  const content = fs.existsSync(ignorePath)
    ? fs.readFileSync(ignorePath, "utf8")
    : "";
  const required = [".env", ".dev.vars"];
  const missing = required.filter((item) => !content.includes(item));
  if (missing.length > 0) {
    throw new Error(`.gitignore missing entries: ${missing.join(", ")}`);
  }
}

function scanClientAndDist() {
  const hits = [];
  for (const dir of SCAN_DIRS) {
    for (const filePath of walkFiles(path.resolve(dir))) {
      const content = fs.readFileSync(filePath, "utf8");
      for (const pattern of FORBIDDEN_PATTERNS) {
        if (pattern.test(content)) {
          hits.push(`${filePath} matched ${pattern.source}`);
        }
      }
    }
  }
  if (hits.length > 0) {
    throw new Error(`Secret/credential patterns found:\n${hits.join("\n")}`);
  }
}

checkGitignore();
scanClientAndDist();
process.stdout.write("Key and secret hygiene check passed.\n");

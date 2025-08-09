import { execSync } from "child_process";

const lang = process.argv[2];

if (!lang) {
  console.error("lang param is required");
  process.exit(1);
}

try {
  execSync(`tsx scripts/find-boards/${lang}.ts`, { stdio: "inherit" });
} catch {
  process.exit(1);
}

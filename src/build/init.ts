import path from "node:path";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { buildPath } from "../lib/build-path.js";

const encoding: BufferEncoding = "utf-8";
if (!existsSync(buildPath)) {
  mkdirSync(buildPath);
  mkdirSync(path.join(buildPath, "dist"));
}
["package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml"].forEach((filePath) => {
  const absolutePath = `./${filePath}`;
  const fileContent = readFileSync(absolutePath, { encoding });
  writeFileSync(path.join(buildPath, filePath), fileContent, { encoding });
});

execSync(`cp -r dist/* ${buildPath}/dist `);
execSync(`cp src/client/style.css ${buildPath}/dist/client/`);

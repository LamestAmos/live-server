import path from "node:path";
import packageJSON from "../../package.json" with { type: "json" };
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const encoding: BufferEncoding = "utf-8";
const buildPath = path.join(process.env.HOME ?? "$HOME", `.${packageJSON.name}`);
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

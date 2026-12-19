import { createHash } from "node:crypto";

export function hashFile(content: string): string {
  const hasher = createHash("sha1").setEncoding("hex");
  hasher.write(content);

  return hasher.end().read();
}

export function constructCompoundHash(paths: string[], hashMap: Map<string, string>) {
  return paths.reduce((acc, path) => `${acc}${hashMap.get(path) ?? ""}`, "");
}

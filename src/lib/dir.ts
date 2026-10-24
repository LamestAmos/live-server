import type { Dirent } from "node:fs";
import { opendir, readFile } from "node:fs/promises";
import { resolve, relative } from "node:path";

export async function readDirent(dirent: Dirent<string>) {
  const contents = await readFile(getAbsolutePath(dirent), { encoding: "utf8" });
  return contents;
}

export function getAbsolutePath(dirent: Dirent<string>) {
  return resolve(dirent.parentPath, dirent.name);
}

export function getRelativePath(dirent: Dirent<string>) {
  return relative(process.cwd(), getAbsolutePath(dirent));
}

export async function getDirents(path: string) {
  const dirPaths: Dirent<string>[] = [];
  try {
    const dir = await opendir(path);
    for await (const dirent of dir) dirPaths.push(dirent);
  } catch (err) {
    console.error(err);
  }

  return dirPaths;
}

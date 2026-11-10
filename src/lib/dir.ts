import type { Dirent } from "node:fs";
import { opendir, readFile } from "node:fs/promises";
import { resolve, relative, dirname } from "node:path";
import { args } from "./args.js";

export async function readDirent(dirent: Dirent<string>) {
  const contents = await readFile(getAbsolutePath(dirent), { encoding: "utf8" });
  return contents;
}

export function getAbsolutePath(dirent: Dirent<string>) {
  return resolve(dirent.parentPath, dirent.name);
}

export function getRelativePath(dirent: Dirent<string>) {
  return relative(args.path, getAbsolutePath(dirent));
}

export function getParentPath(dirent: Dirent<string>) {
  const relativePath = getRelativePath(dirent);
  const parentPath = dirname(relativePath);
  const arr = parentPath.split("/");
  arr.pop();
  return arr.join("/");
}

export async function getDirents(path: string) {
  const dirents: Dirent<string>[] = [];
  try {
    const dir = await opendir(path);
    for await (const dirent of dir) dirents.push(dirent);
  } catch (err) {
    console.error(err);
  }

  return dirents;
}

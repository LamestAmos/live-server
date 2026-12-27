import type { Dirent } from "node:fs";
import { mkdtemp, opendir, readFile, rm } from "node:fs/promises";
import { resolve, relative, dirname, join, matchesGlob } from "node:path";
import args from "./command.js";
import { tmpdir } from "node:os";
import { tryCatch } from "./utils.js";

export function readDirent(dirent: Dirent<string>) {
  return getFileContent(getAbsolutePath(dirent));
}

export async function getFileContent(filePath: string) {
  const [err, content] = await tryCatch(readFile(filePath, { encoding: "utf-8" }));
  if (err) return "";
  return content;
}

export function getAbsolutePath(dirent: Dirent<string>) {
  try {
    return resolve(dirent.parentPath, dirent.name);
  } catch {
    return "";
  }
}

export function getRelativePath(dirent: Dirent<string>) {
  try {
    return relative(args.path, getAbsolutePath(dirent));
  } catch {
    return "";
  }
}

export function pathExcluded(dirent: Dirent<string>) {
  return matchesGlob(dirent.name, args.exclude);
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
  } catch {
    // console.error(err);
  }

  return dirents;
}

export async function createTmpDir() {
  const [err, tmpDir] = await tryCatch(mkdtemp(join(tmpdir(), "live-server-")));

  if (err) {
    console.error(err);
    return;
  }

  return tmpDir;
}

export async function rmTmpDir(tmpDir: string | undefined | null) {
  if (tmpDir) {
    await rm(tmpDir, { force: true, recursive: true });
  }
}

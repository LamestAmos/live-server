import { existsSync, watch, type WatchEventType } from "node:fs";
import { readFile } from "node:fs/promises";
import { getAbsolutePath, getDirents } from "./dir.js";

type FolderWatcherEvent = {
  ev: WatchEventType;
  file: string;
};

type FileWatcherEvent = FolderWatcherEvent & {
  content: string;
};

export function fileWatch(file: string, callback: (ev: FileWatcherEvent) => void) {
  return watch(file, { encoding: "utf-8" }, async (ev) => {
    if (!existsSync(file)) {
      console.error(`${file} does not exist`);
      return;
    }
    const content = await readFile(file, { encoding: "utf-8" });
    callback({ ev, file, content });
  });
}

export async function folderWatch(
  folder: string,
  callback: (ev: FolderWatcherEvent) => void,
  depth = 5,
) {
  if (depth <= 0) return;
  const dirents = await getDirents(folder);

  const watchers = dirents
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => folderWatch(getAbsolutePath(dirent), callback, --depth));

  let folderWatcher = watch(folder, { encoding: "utf-8" }, async (ev, file) => {
    if (file && !existsSync(file)) {
      console.error(`${file} does not exist`);
      return;
    }
    if (ev === "rename") {
      callback({ ev, file: file ?? folder });
      const newFolderWather = await folderWatch(folder, callback);
      if (newFolderWather != null) {
        watchers.forEach(async (w) => {
          const watcher = await w;
          watcher?.().close();
        });
        folderWatcher = newFolderWather();
      }
    }
  });

  return () => folderWatcher;
}

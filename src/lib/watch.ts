import { watch, type WatchEventType } from "node:fs";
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

  const watchers = await Promise.all(
    dirents
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => folderWatch(getAbsolutePath(dirent), callback, depth - 1)),
  );

  let folderWatcher = watch(folder, { encoding: "utf-8" }, async (ev, file) => {
    if (ev === "rename") {
      callback({ ev, file: file ?? folder });
      const newFolderWather = await folderWatch(folder, callback);
      if (newFolderWather != null) {
        watchers.forEach(async (watcher) => {
          watcher?.().close();
        });
        folderWatcher = newFolderWather();
      }
    }
  });

  return () => folderWatcher;
}

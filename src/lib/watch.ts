import { watch, type WatchEventType } from "node:fs";
import { readFile } from "node:fs/promises";

type WatcherEvent = {
  ev: WatchEventType;
  file: string;
  content: string;
};
export function watcher(file: string, callback: (ev: WatcherEvent) => void) {
  watch(file, { encoding: "utf-8" }, async (ev) => {
    if (ev === "change") {
      const content = await readFile(file, { encoding: "utf-8" });
      callback({ ev, file, content });
    }
  });
}

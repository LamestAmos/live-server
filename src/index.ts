#!/usr/bin/env node

import { serve } from "@hono/node-server";
import { createTmpDir, rmTmpDir } from "./lib/dir.js";
import args from "./lib/command.js";
import { folderWatch } from "./lib/watch.js";
import createApp from "./app.js";

const tmpDir = await createTmpDir();

const liveServe = async (callback?: () => void) => {
  const app = await createApp(args.log);
  return serve(
    {
      ...app,
      port: args.port,
    },
    async (info) => {
      console.log(`Server is up and running on http://localhost:${info.port}`);
      await folderWatch(args.path, async () => {
        await restartServer();
      });
      callback?.();
    },
  );
};

let server = await liveServe();

process.on("SIGINT", async () => {
  server.close();
  await rmTmpDir(tmpDir);
  process.exit(0);
});

process.on("SIGTERM", () => {
  server.close(async (err) => {
    await rmTmpDir(tmpDir);
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});

function restartServer() {
  if (!server) return Promise.resolve();
  if (!server.listening) return Promise.resolve();
  return new Promise<void>((resolve) =>
    server.close(async (err) => {
      if (err) {
        console.error(err);
      }
      console.log("Restarting server....");
      server = await liveServe(resolve);
    }),
  );
}

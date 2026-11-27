#!/usr/bin/env node

import { serve } from "@hono/node-server";
import app from "./app.js";
import { createTmpDir, rmTmpDir } from "./lib/dir.js";
import args from "./lib/command.js";

const tmpDir = await createTmpDir();

const server = serve(
  {
    ...app,
    port: args.port,
  },
  (info) => {
    console.log(`Server is up and running on http://localhost:${info.port}`);
  },
);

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

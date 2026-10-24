import { Hono } from "hono";
import type { Dirent } from "node:fs";
import { getAbsolutePath, getDirents, readDirent } from "./dir.js";
import { Page } from "../components/Page.js";

export async function mountFilePath(app: Hono, dirent: Dirent<string>) {
  if (!dirent.isFile()) {
    const route = await createAppExplorer(getAbsolutePath(dirent));

    app.route(dirent.name, route);
    return;
  }

  app.get(dirent.name, async (ctx) => {
    const content = await readDirent(dirent);
    return ctx.text(content);
  });
}

export async function createAppExplorer(path = process.cwd()) {
  const app = new Hono({ strict: false });

  const dirents = await getDirents(path);

  app.get("/", (ctx) => {
    return ctx.render(<Page dirents={dirents} />);
  });

  await Promise.all(
    dirents.map(async (dirent) => {
      // if (dirent.name === "node_modules") return;
      await mountFilePath(app, dirent);
    }),
  );

  return app;
}

import { Hono } from "hono";
import type { Dirent } from "node:fs";
import { getAbsolutePath, getDirents, readDirent } from "./dir.js";
import { DirectoryPage } from "../components/DirectoryPage.js";

export async function mountFilePath(app: Hono, dirent: Dirent<string>) {
  if (!dirent.isFile()) {
    const route = await createAppExplorer(getAbsolutePath(dirent));

    app.route(dirent.name, route);
    return;
  }

  app.get(dirent.name, async (ctx) => {
    const content = await readDirent(dirent);
    if (dirent.name.endsWith(".html")) {
      return ctx.html(content);
    }
    return ctx.text(content);
  });
}

export async function createAppExplorer(path = process.cwd()) {
  const app = new Hono({ strict: false });

  const dirents = await getDirents(path);

  app.get("/", (ctx) => {
    return ctx.render(<DirectoryPage dirents={dirents} />);
  });

  await Promise.all(dirents.map((dirent) => mountFilePath(app, dirent)));

  return app;
}

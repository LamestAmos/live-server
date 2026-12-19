import { Hono } from "hono";
import type { Dirent } from "node:fs";
import { getAbsolutePath, getDirents, readDirent } from "./dir.js";
import { DirectoryPage } from "../components/DirectoryPage.js";
import args from "./command.js";
import { fileWatch } from "./watch.js";
import { getLinks } from "./get-links.js";
import { assets } from "./assets.js";
import { constructCompoundHash, hashFile } from "./hash.js";

const hashMap = new Map<string, string>();

export async function mountFilePath(app: Hono, dirent: Dirent<string>, depth: number) {
  if (!dirent.isFile()) {
    const route = await createAppExplorer(getAbsolutePath(dirent), depth);

    app.route(dirent.name, route);
    return;
  }

  app.get(dirent.name, async (ctx) => {
    const content = await readDirent(dirent);
    const wantUpdate = ctx.req.query("update");
    const path = getAbsolutePath(dirent);
    if (dirent.name.endsWith(".html")) {
      const absolutePaths = [path, ...getLinks(content, dirent.parentPath)];
      const hash = constructCompoundHash(absolutePaths, hashMap);
      if (wantUpdate === "true" && hash) {
        return ctx.text(hash);
      }

      const script = assets.scriptJs;
      // console.log(absolutePaths);

      absolutePaths.forEach((path) =>
        fileWatch(path, (ev) => {
          hashMap.set(path, hashFile(ev.content));
        }),
      );
      return ctx.html(`${content}<script type="module">${script}</script>`);
    }
    if (dirent.name.endsWith(".css")) {
      ctx.header("Content-Type", "text/css; charset=utf-8");
      return ctx.body(content);
    }

    if (dirent.name.endsWith(".json")) {
      return ctx.json(JSON.parse(content));
    }
    return ctx.text(content);
  });
}

export async function createAppExplorer(path = args.path, depth = args.depth) {
  const app = new Hono({ strict: false });

  const dirents = await getDirents(path);

  app.get("/", (ctx) => {
    return ctx.render(<DirectoryPage dirents={dirents} maxReached={depth <= 0} />);
  });

  if (depth <= 0) {
    return app;
  }

  await Promise.all(dirents.map((dirent) => mountFilePath(app, dirent, depth - 1)));

  return app;
}

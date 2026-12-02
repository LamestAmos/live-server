import { createMiddleware } from "hono/factory";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { buildPath } from "../lib/build-path.js";

export const renderer = createMiddleware(async (ctx, next) => {
  ctx.setRenderer(async (content) => {
    const styles = await readFile(path.resolve(buildPath, "./dist/client/style.css"), {
      encoding: "utf-8",
    });
    return ctx.html(
      <html>
        <head>
          <style>{`
            ${styles}
          `}</style>
        </head>
        <body>{content}</body>
      </html>,
    );
  });
  await next();
});

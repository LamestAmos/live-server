import { createMiddleware } from "hono/factory";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export const renderer = createMiddleware(async (ctx, next) => {
  ctx.setRenderer(async (content) => {
    const styles = await readFile(resolve(process.cwd(), "./static/style.css"), {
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

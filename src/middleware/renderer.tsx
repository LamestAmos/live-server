import { createMiddleware } from "hono/factory";
import { readFile } from "node:fs/promises";

export const renderer = createMiddleware(async (ctx, next) => {
  ctx.setRenderer(async (content) => {
    const styles = await readFile((process.cwd(), "./src/client/style.css"), {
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

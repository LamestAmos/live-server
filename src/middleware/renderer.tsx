import { createMiddleware } from "hono/factory";
import { assets } from "../lib/assets.js";

export const renderer = createMiddleware(async (ctx, next) => {
  ctx.setRenderer(async (content) => {
    const styles = assets.styleCss;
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

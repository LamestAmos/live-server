import { createMiddleware } from "hono/factory";

export const renderer = createMiddleware(async (ctx, next) => {
  ctx.setRenderer((content) => {
    return ctx.html(
      <html>
        <head></head>
        <body>{content}</body>
      </html>,
    );
  });
  await next();
});

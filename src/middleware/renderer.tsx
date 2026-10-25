import { createMiddleware } from "hono/factory";

export const renderer = createMiddleware(async (ctx, next) => {
  ctx.setRenderer((content) => {
    return ctx.html(
      <html>
        <head>
          <link rel="stylesheet" href="/static/style.css" />
        </head>
        <body>{content}</body>
      </html>,
    );
  });
  await next();
});

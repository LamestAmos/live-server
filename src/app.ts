import { logger } from "hono/logger";
import { createAppExplorer } from "./lib/explorer.js";
import { Hono } from "hono";
import { renderer } from "./middleware/renderer.js";

export default async function createApp() {
  const app = new Hono({ strict: false });
  app.use(logger(), renderer);
  app.route("/", await createAppExplorer());

  return app;
}

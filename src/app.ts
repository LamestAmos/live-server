import { logger } from "hono/logger";
import { createAppExplorer } from "./lib/explorer.js";
import { Hono } from "hono";

const app = new Hono();
app.use(logger());
app.route("/", await createAppExplorer());

export default app;

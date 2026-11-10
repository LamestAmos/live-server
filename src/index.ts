import { serve } from "@hono/node-server";
import app from "./app.js";
import { args } from "./lib/args.js";

const server = serve(
  {
    ...app,
    port: args.port,
  },
  (info) => {
    console.log(`Server is up and running on http://localhost:${info.port}`);
  },
);

process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});

process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});

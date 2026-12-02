import path from "node:path";
import packageJSON from "../../package.json" with { type: "json" };

export const buildPath = path.join(process.env.HOME ?? "$HOME", `.${packageJSON.name}`);

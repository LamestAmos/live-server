import { parseArgs, type ParseArgsOptionsConfig } from "node:util";

const options: ParseArgsOptionsConfig = {
  port: {
    type: "string",
    default: "5500",
  },
  depth: {
    type: "string",
    default: "3",
  },
  path: {
    type: "string",
    default: process.cwd(),
  },
};

const parsedArgs = parseArgs({ options, strict: false });

/**
 * @deprecated
 */
export const args = {
  port: Number(parsedArgs.values.port),
  depth: Number(parsedArgs.values.depth),
  path: String(parsedArgs.values.path),
};

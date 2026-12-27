import { Command } from "commander";
import packageJSON from "../../package.json" with { type: "json" };

const validateNum = (
  num: string | undefined,
  name: string = "",
  callback?: (num: number) => void,
) => {
  const asNumber = Number(num);
  if (num && isNaN(asNumber)) {
    console.error(`${name} must be number`);
    process.exit(1);
  }
  callback?.(asNumber);
};

const program = new Command(packageJSON.name)
  // Port
  .option("-p, --port <number>", "Port of the local server", "3000")
  .action(({ port }) =>
    validateNum(port, "port", (port) => {
      if (port <= 0 || port >= 65536 || !Number.isInteger(port)) {
        console.error(`Invalid port number: ${port}`);
        process.exit(1);
      }
    }),
  )
  // Depth
  .option("-d, --depth <number>", "Number of levels of file traversal", "3")
  .action(({ depth }) =>
    validateNum(depth, "depth", (depth) => {
      if (depth < 0 || !Number.isInteger(depth)) {
        console.error("depth must be a positive interger");
        process.exit(1);
      }
    }),
  )
  // Path
  .option("-P, --path <string>", "folder path to traverse", process.cwd())
  // Exclude
  .option("-x, --exclude <glob>", "matched folders/files will be ignored", ".*")
  // No Live
  .option("-N, --no-live", "flag to remove live updates")
  // Logs
  .option("-L, --log", "flag to output server logs");

program.version(packageJSON.version).description(packageJSON.description).parse();

const { port, depth, path, exclude, live, log } = program.opts();

const args = {
  port: Number(port),
  depth: Number(depth),
  path,
  exclude,
  live,
  log,
};

export default args;

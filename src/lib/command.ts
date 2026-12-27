import { Command } from "commander";
import packageJSON from "../../package.json" with { type: "json" };

const program = new Command(packageJSON.name)
  .option("-p, --port <number>", "Port of the local server", "3000")
  .option("-d, --depth <number>", "Number of levels of file traversal", "3")
  .option("-P, --path <string>", "folder path to traverse", process.cwd())
  .option("-x, --exclude <glob>", "matched folders/files will be ignored", ".*")
  .option("-N, --no-live", "flag to remove live updates")
  .option("-L, --log", "flag to output server logs")
  .action(({ depth, port }) => {
    const parsedDepth = Number(depth);
    if (isNaN(parsedDepth) || parsedDepth <= 0 || !Number.isInteger(parsedDepth)) {
      console.error("depth must be a positive integer");
      process.exit(1);
    }

    const parsedPort = Number(port);
    if (
      isNaN(parsedPort) ||
      parsedPort < 0 ||
      parsedPort >= 65536 ||
      !Number.isInteger(parsedPort)
    ) {
      console.error(`Invalid port number: ${port}`);
      process.exit(1);
    }
  });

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

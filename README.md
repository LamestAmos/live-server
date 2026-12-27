# Live Server

A CLI tool to open a local dev server

## Features

- Traverses the file system to create routes for each directory, sub-directory and the files within them
- Watches for file changes and automatically reloads listening html files.

## Installation _(for development)_

```
git clone https://github.com/LamestAmos/live-server.git
cd live-server
```

Then,

```
pnpm i
pnpm dev
```

## Usage

```
Usage: live-server [options]

A utility to start up a local dev server

Options:
  -p, --port <number>   Port of the local server (default: "3000")
  -d, --depth <number>  Number of levels of file traversal (default: "3")
  -P, --path <string>   folder path to traverse (default: "/path/to/cwd/")
  -x, --exclude <glob>  matched folders/files will be ignored (default: ".*")
  -N, --no-live         flag to remove live updates
  -L, --log             flag to output server logs
  -V, --version         output the version number
  -h, --help            display help for command
```

## TODO

**Fix**: Refresh routes when a file is added, removed or renamed **Done**

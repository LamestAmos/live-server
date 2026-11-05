import type { FC } from "hono/jsx";
import type { Dirent } from "node:fs";
import { getRelativePath } from "../lib/dir.js";

const FolderSVG: FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 100 100">
      <text y=".9em" x="-0.1em" font-size="90">
        📂
      </text>
    </svg>
  );
};

const FileSVG: FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 100 100">
      <text y=".9em" x="-0.1em" font-size="90">
        📄
      </text>
    </svg>
  );
};

export const DirectoryPage: FC<{ dirents: Dirent<string>[] }> = ({ dirents }) => {
  const sortedDirents = dirents.toSorted((a, b) => {
    const directoryCompare = +b.isDirectory() - +a.isDirectory();
    const fileCompare = +b.isFile() - +a.isFile();
    const nameCompare = a.name.localeCompare(b.name);
    // Directories are given precedence over files. Name compare acts as fallback
    return directoryCompare - fileCompare + nameCompare;
  });

  return (
    <ul>
      <li>
        <a href="..">../</a>
      </li>
      {sortedDirents.map((dirent) => {
        const { name } = dirent;
        return (
          <li>
            {dirent.isDirectory() ? <FolderSVG /> : <FileSVG />}
            <a href={`/${getRelativePath(dirent)}`}>{name}</a>{" "}
          </li>
        );
      })}
    </ul>
  );
};

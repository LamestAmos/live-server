import type { FC } from "hono/jsx";
import type { Dirent } from "node:fs";
import { getParentPath, getRelativePath } from "../lib/dir.js";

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

export const DirectoryPage: FC<{
  dirents: Dirent<string>[];
  maxReached?: boolean;
}> = ({ dirents, maxReached = false }) => {
  const leadsToDir = (dirent: Dirent<string>) => dirent.isDirectory() || dirent.isSymbolicLink();
  const sortedDirents = dirents.toSorted((a, b) => {
    const directoryCompare = +leadsToDir(b) - +leadsToDir(a);
    const fileCompare = +b.isFile() - +a.isFile();
    const nameCompare = a.name.localeCompare(b.name);
    // Directories are given precedence over files. Name compare acts as fallback
    return directoryCompare - fileCompare + nameCompare;
  });
  const parentPath = getParentPath(dirents[0]);

  return (
    <>
      <title>{parentPath}</title>
      <ul>
        <li>
          <a href={`/${parentPath}`}>../</a>
        </li>
        {sortedDirents.map((dirent) => {
          const { name } = dirent;
          return (
            <li>
              {leadsToDir(dirent) ? <FolderSVG /> : <FileSVG />}
              {maxReached ? name : <a href={`/${getRelativePath(dirent)}`}>{name}</a>}
            </li>
          );
        })}
      </ul>
    </>
  );
};

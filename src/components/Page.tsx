import type { FC } from "hono/jsx";
import type { Dirent } from "node:fs";
import { getRelativePath } from "../lib/dir.js";

export const Page: FC<{ dirents: Dirent<string>[] }> = ({ dirents }) => {
  return (
    <ul>
      {dirents.map((dirent) => {
        const { name } = dirent;
        return (
          <li>
            {" "}
            <a href={`/${getRelativePath(dirent)}`}>{name}</a>{" "}
          </li>
        );
      })}
    </ul>
  );
};

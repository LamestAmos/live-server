import { parseHTML } from "linkedom";
import path from "node:path";
import args from "./command.js";
import { existsSync } from "node:fs";

export function getLinks(html: string, parentPath: string) {
  const { document } = parseHTML(html);

  const links = [...document.querySelectorAll("a"), ...document.querySelectorAll("link")].map(
    (tag) => tag.href,
  );

  const scripts = [...document.querySelectorAll("script")].map((script) => script.src);

  const relativeLinks = [...scripts, ...links].filter((link) => isRelative(link));

  const absolutePaths = relativeLinks
    .map((link) => path.resolve(args.path, parentPath, appendBreadCrumb(link)))
    .filter((path) => existsSync(path));

  return absolutePaths;
}

function isRelative(path: string) {
  return !path.startsWith("http");
}

function appendBreadCrumb(link: string) {
  if (!link.startsWith("/")) {
    return link;
  }
  return `.${link}`;
}

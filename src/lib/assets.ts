import { readFileSync } from "node:fs";
import { getAsset, isSea } from "node:sea";

function getStyleCss() {
  if (isSea()) {
    return getAsset("style.css", "utf-8");
  }
  return readFileSync("./client/style.css", { encoding: "utf-8" });
}

function getScriptJs() {
  if (isSea()) {
    return getAsset("script.js", "utf-8");
  }
  return readFileSync("./client/script.js", { encoding: "utf-8" });
}

export const assets = {
  styleCss: getStyleCss(),
  scriptJs: getScriptJs(),
};

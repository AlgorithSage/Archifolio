import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

const find = (dir: string, name: string, extensions: string[]) => {
  const ext = extensions.find((e) => existsSync(join(process.cwd(), "public", dir, `${name}.${e}`)));
  return ext ? `/${dir}/${name}.${ext}` : null;
};

/** Finds public/images/<name>.<ext>. Returns null until the file is there, and the page shows a labelled slot. */
export const findImage = (name: string) => find("images", name, ["avif", "webp", "jpg", "jpeg", "png"]);
export const findResume = () => find("files", "resume", ["pdf"]);

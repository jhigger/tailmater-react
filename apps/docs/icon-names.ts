import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The icons that the docs use, for a font with only those: about 15 KB instead of 460 KB.
 *
 * It takes every name in an `<Icon>`, and every string on a line about an icon. That is more than
 * needed, but Google Fonts ignores names it does not know.
 */
export function findIconNames(folder: string) {
  const names = new Set<string>();
  const files = readdirSync(folder, { recursive: true, encoding: "utf8" });

  for (const file of files) {
    if (!file.endsWith(".tsx")) continue;
    const code = readFileSync(join(folder, file), "utf8");
    for (const [, name] of code.matchAll(/>\s*([a-z0-9_]+)\s*<\/Icon>/g)) names.add(name!);
    for (const line of code.split("\n")) {
      if (!/icon/i.test(line)) continue;
      for (const [, name] of line.matchAll(/"([a-z0-9_]+)"/g)) names.add(name!);
    }
  }

  // Google Fonts only accepts them in this order.
  return [...names].sort();
}

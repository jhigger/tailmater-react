/**
 * Generates registry.json, the input of `shadcn build`, from the source files.
 *
 * Dependencies are read from each component's imports and the theme from theme.css, so
 * adding a component or token needs no registry changes.
 */
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import postcss, { type AtRule, type ChildNode, type Container } from "postcss";

type CssObject = { [selector: string]: string | CssObject };

const root = join(import.meta.dirname, "..");
const uiDir = "src/components/ui";

/** Consumers map this namespace to the registry URL in their components.json. */
const namespace = "@tailmater";

function toCssObject(container: Container): CssObject {
  const result: CssObject = {};
  container.each((node: ChildNode) => {
    if (node.type === "decl") result[node.prop] = node.value;
    if (node.type === "rule") result[node.selector] = toCssObject(node);
    if (node.type === "atrule") result[`@${node.name} ${node.params}`.trim()] = toCssObject(node);
  });
  return result;
}

function toVariables(container: Container): Record<string, string> {
  const variables: Record<string, string> = {};
  container.each((node) => {
    if (node.type === "decl") variables[node.prop.replace(/^--/, "")] = node.value;
  });
  return variables;
}

function buildTheme() {
  const theme: Record<string, string> = {};
  let light: Record<string, string> = {};
  let dark: Record<string, string> = {};
  const css: CssObject = {};

  postcss.parse(readFileSync(join(root, "src/theme.css"), "utf8")).each((node) => {
    if (node.type === "rule" && node.selector === ":root") light = toVariables(node);
    else if (node.type === "rule" && node.selector === ".dark") dark = toVariables(node);
    else if (node.type === "atrule") {
      const { name, params } = node as AtRule;
      if (name === "theme") Object.assign(theme, toVariables(node as Container));
      else if (["utility", "keyframes", "property"].includes(name)) {
        css[`@${name} ${params}`] = toCssObject(node as Container);
      } else if (name === "import") css[`@import ${params}`] = {};
      // `@source`, `@custom-variant` and `@layer base` are already part of a shadcn project's setup.
    } else if (node.type !== "comment") {
      throw new Error(`theme.css: the registry does not know what to do with "${node.toString()}"`);
    }
  });

  return {
    name: "theme",
    type: "registry:style",
    title: "Tailmater theme",
    description: "Material 3 colors, elevation and state layers.",
    dependencies: ["class-variance-authority", "cn"],
    devDependencies: ["shadcn", "tw-animate-css"],
    cssVars: { theme, light, dark },
    css,
  };
}

/** Every project has these, and installing one again could give it a version unlike the other. */
const builtIn = new Set(["react", "react-dom"]);

function readImports(path: string) {
  const source = readFileSync(join(root, path), "utf8");
  return [...source.matchAll(/from "([^"]+)"/g)].map((match) => match[1] as string);
}

function toPackageName(specifier: string) {
  return specifier
    .split("/")
    .slice(0, specifier.startsWith("@") ? 2 : 1)
    .join("/");
}

function buildComponent(file: string) {
  const name = basename(file, ".tsx");
  const imports = readImports(`${uiDir}/${file}`);

  const dependencies = new Set<string>();
  const registryDependencies = new Set([`${namespace}/theme`]);
  for (const specifier of imports) {
    if (specifier.startsWith("@/components/ui/")) {
      registryDependencies.add(`${namespace}/${basename(specifier)}`);
    } else if (!builtIn.has(specifier)) {
      dependencies.add(toPackageName(specifier));
    }
  }

  return {
    name,
    type: "registry:ui",
    title: name.replace(
      /(^|-)(\w)/g,
      (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase(),
    ),
    dependencies: [...dependencies],
    registryDependencies: [...registryDependencies],
    files: [{ path: `${uiDir}/${file}`, type: "registry:ui" }],
  };
}

/** Colors for the code in a `CodeBlock`. Separate from it, as not everyone needs Shiki. */
function buildHighlighter() {
  const hook = "src/hooks/use-highlighted-code.ts";
  const highlighter = "src/lib/highlighter.tsx";
  const packages = [...readImports(hook), ...readImports(highlighter)]
    .filter((specifier) => !builtIn.has(specifier) && !specifier.startsWith("@/"))
    .map(toPackageName);

  return {
    name: "use-highlighted-code",
    type: "registry:hook",
    title: "Highlighted code",
    dependencies: [...new Set(packages)],
    registryDependencies: [`${namespace}/theme`],
    files: [
      { path: hook, type: "registry:hook" },
      { path: highlighter, type: "registry:lib" },
    ],
  };
}

const components = readdirSync(join(root, uiDir))
  .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
  .sort()
  .map(buildComponent);

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "tailmater",
  homepage: "https://github.com/jhigger/tailmater-react",
  items: [buildTheme(), ...components, buildHighlighter()],
};

// `shadcn build` only adds files, so components that were removed would stay installable.
rmSync(join(root, "../../apps/docs/public/r"), { recursive: true, force: true });

writeFileSync(join(root, "registry.json"), `${JSON.stringify(registry, null, 2)}\n`);
console.log(`registry.json: ${registry.items.length} items`);

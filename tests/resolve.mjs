// Lets Node run the TypeScript sources directly: resolves "@/x" and imports without an extension.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (/^(@\/|\.\.?\/)/.test(specifier)) {
      const url = specifier.startsWith("@/") ? new URL(specifier.slice(2), root) : new URL(specifier, context.parentURL);
      const file = fileURLToPath(url) + ".ts";
      if (existsSync(file)) return next(pathToFileURL(file).href, context);
    }
    return next(specifier, context);
  },
});

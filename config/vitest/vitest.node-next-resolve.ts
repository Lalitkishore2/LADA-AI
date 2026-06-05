import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const JS_EXT_REPLACEMENTS: Record<string, string[]> = {
  ".js": [".ts", ".tsx", ".js", ".jsx", ".mts", ".cts"],
  ".mjs": [".mts", ".mjs", ".ts"],
  ".cjs": [".cts", ".cjs", ".ts"],
};

function isProbablyVirtualId(id: string): boolean {
  return (
    id.startsWith("\0") ||
    id.startsWith("virtual:") ||
    id.startsWith("/virtual:") ||
    id.startsWith("/@id/") ||
    id.startsWith("/@fs/") ||
    id.startsWith("node:") ||
    id.startsWith("http:") ||
    id.startsWith("https:")
  );
}

function normalizeImporter(importer: string): string {
  return importer.startsWith("file:") ? fileURLToPath(importer) : importer;
}

export function nodeNextTsImportResolver(): Plugin {
  return {
    name: "lada:vitest-node-next-ts-import-resolver",
    enforce: "pre",
    resolveId(source, importer) {
      if (!importer || typeof source !== "string") {
        return null;
      }
      if (isProbablyVirtualId(source) || isProbablyVirtualId(importer)) {
        return null;
      }
      if (!source.startsWith(".")) {
        return null;
      }

      const sourceExt = path.extname(source);
      const candidatesExts = JS_EXT_REPLACEMENTS[sourceExt];
      if (!candidatesExts) {
        return null;
      }

      const importerPath = normalizeImporter(importer);
      const importerDir = path.dirname(importerPath);
      const sourceWithoutExt = source.slice(0, -sourceExt.length);

      for (const ext of candidatesExts) {
        const candidatePath = path.resolve(importerDir, `${sourceWithoutExt}${ext}`);
        try {
          if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
            return candidatePath;
          }
        } catch {
          // Ignore broken filesystems / permission issues and let Vite keep trying.
        }
      }

      return null;
    },
  };
}

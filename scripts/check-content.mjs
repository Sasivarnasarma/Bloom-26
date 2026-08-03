import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const projectRoot = resolve(import.meta.dirname, "..");
const sourceRoot = join(projectRoot, "src");
const publicRoot = join(projectRoot, "public");
const sourceExtensions = new Set([".ts", ".tsx"]);

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const sourceFiles = walk(sourceRoot).filter((file) => sourceExtensions.has(extname(file)));
const missingAssets = [];
const assetPattern = /["'](\/?(?:images|logos)\/[^"']+)["']/g;

for (const file of sourceFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(assetPattern)) {
    const publicPath = match[1].replace(/^\//, "");
    if (!existsSync(join(publicRoot, publicPath))) {
      missingAssets.push(`${relative(projectRoot, file)}: ${match[1]}`);
    }
  }
}

const gallerySource = readFileSync(join(sourceRoot, "data", "gallery.ts"), "utf8");
const galleryIds = Array.from(
  gallerySource.matchAll(/\bid:\s*["']([^"']+)["']/g),
  (match) => match[1],
);
const duplicateGalleryIds = galleryIds.filter((id, index) => galleryIds.indexOf(id) !== index);

if (missingAssets.length > 0 || duplicateGalleryIds.length > 0) {
  if (missingAssets.length > 0) {
    console.error("Missing public assets:\n" + missingAssets.join("\n"));
  }
  if (duplicateGalleryIds.length > 0) {
    console.error("Duplicate gallery IDs: " + [...new Set(duplicateGalleryIds)].join(", "));
  }
  process.exitCode = 1;
} else {
  console.log(
    `Content check passed: ${galleryIds.length} gallery items and all local assets are valid.`,
  );
}

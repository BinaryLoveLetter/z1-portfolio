import { rename, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(rootDir, "public");

const showcaseAssets = [
  "showcase-cinematic-bg.png",
  "showcase-showreel-bg.png",
  "showcase-showreel-bg-v2.png",
];

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function writeVariant(inputPath, outputPath, format) {
  const image = sharp(inputPath);

  if (format === "avif") {
    await image.avif({ effort: 6, quality: 52 }).toFile(outputPath);
  } else {
    await image.webp({ effort: 6, quality: 74 }).toFile(outputPath);
  }
}

async function writeOptimizedPng(inputPath) {
  const tempPath = `${inputPath}.tmp`;

  await sharp(inputPath)
    .png({
      adaptiveFiltering: true,
      compressionLevel: 9,
      effort: 10,
      palette: true,
      quality: 84,
    })
    .toFile(tempPath);
  await rename(tempPath, inputPath);
}

async function optimizeAsset(fileName) {
  const inputPath = path.join(publicDir, fileName);
  const assetName = fileName.replace(/\.png$/u, "");
  const avifPath = path.join(publicDir, `${assetName}.avif`);
  const webpPath = path.join(publicDir, `${assetName}.webp`);

  await writeVariant(inputPath, avifPath, "avif");
  await writeVariant(inputPath, webpPath, "webp");
  await writeOptimizedPng(inputPath);

  const [source, avif, webp] = await Promise.all([
    stat(inputPath),
    stat(avifPath),
    stat(webpPath),
  ]);

  console.log(
    `${fileName}: fallback png ${formatBytes(source.size)}, avif ${formatBytes(avif.size)}, webp ${formatBytes(webp.size)}`
  );
}

await Promise.all(showcaseAssets.map(optimizeAsset));

import { inflateSync } from "node:zlib";

type PngImage = {
  width: number;
  height: number;
  channels: 3 | 4;
  data: Uint8Array;
};

export type VisualStats = {
  width: number;
  height: number;
  averageLuminance: number;
  visibleRatio: number;
  brightRatio: number;
  colorfulRatio: number;
};

function paethPredictor(left: number, up: number, upLeft: number) {
  const estimate = left + up - upLeft;
  const distanceLeft = Math.abs(estimate - left);
  const distanceUp = Math.abs(estimate - up);
  const distanceUpLeft = Math.abs(estimate - upLeft);

  if (distanceLeft <= distanceUp && distanceLeft <= distanceUpLeft) return left;
  if (distanceUp <= distanceUpLeft) return up;
  return upLeft;
}

function decodePng(buffer: Buffer): PngImage {
  if (buffer.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error("截图不是有效 PNG");
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idatChunks: Buffer[] = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString("ascii", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const chunk = buffer.subarray(dataStart, dataEnd);

    if (type === "IHDR") {
      width = chunk.readUInt32BE(0);
      height = chunk.readUInt32BE(4);
      bitDepth = chunk[8];
      colorType = chunk[9];
      interlace = chunk[12];
    } else if (type === "IDAT") {
      idatChunks.push(chunk);
    } else if (type === "IEND") {
      break;
    }

    offset = dataEnd + 4;
  }

  if (!width || !height || bitDepth !== 8 || interlace !== 0 || (colorType !== 2 && colorType !== 6)) {
    throw new Error(`不支持的 PNG 格式: ${width}x${height}, bitDepth=${bitDepth}, colorType=${colorType}`);
  }

  const channels = (colorType === 6 ? 4 : 3) as 3 | 4;
  const stride = width * channels;
  const inflated = inflateSync(Buffer.concat(idatChunks));
  const data = new Uint8Array(height * stride);
  let sourceOffset = 0;

  for (let y = 0; y < height; y += 1) {
    const filter = inflated[sourceOffset];
    sourceOffset += 1;
    const rowOffset = y * stride;

    for (let x = 0; x < stride; x += 1) {
      const raw = inflated[sourceOffset + x];
      const left = x >= channels ? data[rowOffset + x - channels] : 0;
      const up = y > 0 ? data[rowOffset - stride + x] : 0;
      const upLeft = y > 0 && x >= channels ? data[rowOffset - stride + x - channels] : 0;

      let reconstructed = raw;
      if (filter === 1) {
        reconstructed = raw + left;
      } else if (filter === 2) {
        reconstructed = raw + up;
      } else if (filter === 3) {
        reconstructed = raw + Math.floor((left + up) / 2);
      } else if (filter === 4) {
        reconstructed = raw + paethPredictor(left, up, upLeft);
      } else if (filter !== 0) {
        throw new Error(`不支持的 PNG filter: ${filter}`);
      }

      data[rowOffset + x] = reconstructed & 0xff;
    }

    sourceOffset += stride;
  }

  return { width, height, channels, data };
}

export function getVisualStats(buffer: Buffer): VisualStats {
  const image = decodePng(buffer);
  const pixelCount = image.width * image.height;
  let averageLuminance = 0;
  let visiblePixels = 0;
  let brightPixels = 0;
  let colorfulPixels = 0;

  for (let index = 0; index < image.data.length; index += image.channels) {
    const red = image.data[index];
    const green = image.data[index + 1];
    const blue = image.data[index + 2];
    const alpha = image.channels === 4 ? image.data[index + 3] : 255;

    if (alpha < 10) continue;

    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);

    averageLuminance += luminance;
    if (luminance > 8) visiblePixels += 1;
    if (luminance > 42) brightPixels += 1;
    if (chroma > 18 && luminance > 10) colorfulPixels += 1;
  }

  return {
    width: image.width,
    height: image.height,
    averageLuminance: averageLuminance / pixelCount,
    visibleRatio: visiblePixels / pixelCount,
    brightRatio: brightPixels / pixelCount,
    colorfulRatio: colorfulPixels / pixelCount,
  };
}

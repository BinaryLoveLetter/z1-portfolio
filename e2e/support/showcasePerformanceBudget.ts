import type { Page } from "@playwright/test";

const SHOWCASE_BACKGROUND_ASSET_PATTERN =
  /\/showcase-(?:cinematic-bg|showreel-bg(?:-v2)?)\.(avif|webp|png)(?:\?|$)/u;

export type ShowcaseAssetLoad = {
  bytes: number | null;
  format: "avif" | "webp" | "png";
  url: string;
};

export const SHOWCASE_BACKGROUND_BUDGET_BYTES = 320 * 1024;

export function collectShowcaseAssetLoads(page: Page) {
  const loads: ShowcaseAssetLoad[] = [];

  page.on("response", (response) => {
    const match = response.url().match(SHOWCASE_BACKGROUND_ASSET_PATTERN);
    if (!match) return;

    const contentLength = Number(response.headers()["content-length"]);

    loads.push({
      bytes: Number.isFinite(contentLength) ? contentLength : null,
      format: match[1] as ShowcaseAssetLoad["format"],
      url: response.url(),
    });
  });

  return loads;
}

export function getMeasuredShowcaseAssetBytes(loads: ShowcaseAssetLoad[]) {
  return loads.reduce((total, load) => total + (load.bytes ?? 0), 0);
}

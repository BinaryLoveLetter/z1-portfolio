import { expect, test, type Page } from "@playwright/test";
import {
  collectShowcaseAssetLoads,
  getMeasuredShowcaseAssetBytes,
  SHOWCASE_BACKGROUND_BUDGET_BYTES,
} from "./support/showcasePerformanceBudget";
import { getVisualStats, type VisualStats } from "./support/visualStats";

type BrowserProblem = {
  source: "console" | "page";
  message: string;
};

function getLoveLetterVariant(page: Page) {
  return page.locator('#showcase button[role="radio"][title^="二进制情书"]');
}

function collectBrowserProblems(page: Page) {
  const problems: BrowserProblem[] = [];

  page.on("pageerror", (error) => {
    problems.push({ source: "page", message: error.message });
  });

  page.on("console", (message) => {
    if (message.type() !== "error") return;

    problems.push({ source: "console", message: message.text() });
  });

  return problems;
}

async function activateControl(locator: ReturnType<Page["locator"]>) {
  await expect(locator).toHaveCount(1, { timeout: 10_000 });
  await locator.waitFor({ state: "visible" });
  await locator.dispatchEvent("click");
}

async function waitForShowcaseReady(page: Page) {
  await expect(page.locator('section#showcase[aria-label="动效艺境"]')).toHaveAttribute("data-ready", "true", {
    timeout: 15_000,
  });
}

async function waitForRenderFrame(page: Page) {
  await page.waitForTimeout(120);
}

async function scrollWorkbenchIntoActionView(page: Page) {
  await page.evaluate(() => {
    const panel = document.querySelector("#showcase-panel");

    panel?.scrollIntoView({
      behavior: "instant",
      block: "center",
      inline: "nearest",
    });
  });
  await waitForRenderFrame(page);
}

async function setTextareaValue(page: Page, selector: string, value: string) {
  await expect(page.locator(selector)).toHaveCount(1, { timeout: 10_000 });
  await page.evaluate(
    ({ selector: textareaSelector, value: textareaValue }) => {
      const textarea = document.querySelector<HTMLTextAreaElement>(textareaSelector);
      const valueSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;

      if (!textarea || !valueSetter) {
        throw new Error("Textarea is not available");
      }

      valueSetter.call(textarea, textareaValue);
      textarea.dispatchEvent(new Event("input", { bubbles: true }));
      textarea.dispatchEvent(new Event("change", { bubbles: true }));
    },
    { selector, value }
  );
}

async function clickElementByText(page: Page, selector: string, text: string) {
  await page.evaluate(
    ({ selector: elementSelector, text: expectedText }) => {
      const element = Array.from(document.querySelectorAll<HTMLElement>(elementSelector)).find((item) =>
        item.textContent?.replace(/\s+/g, " ").trim().includes(expectedText)
      );

      if (!element) {
        throw new Error(`Element with text "${expectedText}" is not available`);
      }

      element.click();
    },
    { selector, text }
  );
}

async function getLoveLetterCanvasVisualStats(
  page: Page,
  selector = "#showcase .showcase-love-letter .showcase-binary-canvas"
): Promise<VisualStats | null> {
  return page.evaluate((canvasSelector) => {
    const canvas = document.querySelector<HTMLCanvasElement>(canvasSelector);
    const context = canvas?.getContext("2d");

    if (!canvas || !context || canvas.width <= 0 || canvas.height <= 0) return null;

    const image = context.getImageData(0, 0, canvas.width, canvas.height);
    const stepX = Math.max(1, Math.floor(canvas.width / 64));
    const stepY = Math.max(1, Math.floor(canvas.height / 64));
    let averageLuminance = 0;
    let brightPixels = 0;
    let colorfulPixels = 0;
    let visiblePixels = 0;
    let sampleCount = 0;

    for (let y = 0; y < canvas.height; y += stepY) {
      for (let x = 0; x < canvas.width; x += stepX) {
        const index = (y * canvas.width + x) * 4;
        const red = image.data[index];
        const green = image.data[index + 1];
        const blue = image.data[index + 2];
        const alpha = image.data[index + 3];

        sampleCount += 1;
        if (alpha < 10) continue;

        const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
        const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);

        averageLuminance += luminance;
        if (luminance > 8) visiblePixels += 1;
        if (luminance > 42) brightPixels += 1;
        if (chroma > 18 && luminance > 10) colorfulPixels += 1;
      }
    }

    return {
      width: canvas.width,
      height: canvas.height,
      averageLuminance: averageLuminance / sampleCount,
      visibleRatio: visiblePixels / sampleCount,
      brightRatio: brightPixels / sampleCount,
      colorfulRatio: colorfulPixels / sampleCount,
    };
  }, selector);
}

async function expectShowcaseVisualFrame(
  page: Page,
  options: { variant?: "cinematic" | "love-letter" } = {}
) {
  await page.goto("/", { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await waitForShowcaseReady(page);

  if (options.variant === "love-letter") {
    const loveLetterVariant = getLoveLetterVariant(page);

    await activateControl(loveLetterVariant);
    await expect(loveLetterVariant).toHaveAttribute("aria-checked", "true", { timeout: 10_000 });
  }

  const frameSelector =
    options.variant === "love-letter"
      ? "#showcase .showcase-love-letter"
      : "#showcase .showcase-showreel";
  const showreel = page.locator(frameSelector);

  await showreel.waitFor({ state: "visible" });
  await page.evaluate((selector) => {
    const element = document.querySelector(selector);

    if (!element) return;

    const rect = element.getBoundingClientRect();
    const elementTop = rect.top + window.scrollY;
    const topInset = window.innerWidth < 768 ? 72 : 96;

    window.scrollTo({
      top: Math.max(0, elementTop - topInset),
      behavior: "instant",
    });
  }, frameSelector);
  await expect(showreel).toBeVisible({ timeout: 15_000 });
  await page.waitForFunction(
    (selector) => {
      const element = document.querySelector(selector);
      const rect = element?.getBoundingClientRect();
      const visibleHeight = rect
        ? Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top)
        : 0;
      const requiredVisibleHeight = Math.min(340, window.innerHeight * 0.42);

      return Boolean(
        rect &&
          rect.width > 0 &&
          rect.height > 0 &&
          rect.bottom > 0 &&
          rect.top < window.innerHeight &&
          visibleHeight > requiredVisibleHeight
      );
    },
    frameSelector,
    { timeout: 15_000 }
  );
  await page.waitForTimeout(600);

  let stats: VisualStats;

  if (options.variant === "love-letter") {
    const canvasStats = await getLoveLetterCanvasVisualStats(page);

    expect(canvasStats).not.toBeNull();
    stats = canvasStats!;
  } else {
    const screenshot = await page.screenshot({
      animations: "disabled",
      timeout: 30_000,
    });

    stats = getVisualStats(screenshot);
  }
  const statsLabel = JSON.stringify(stats);

  expect(stats.width, statsLabel).toBeGreaterThan(320);
  expect(stats.height, statsLabel).toBeGreaterThan(320);
  expect(stats.averageLuminance, statsLabel).toBeGreaterThan(4);
  expect(stats.visibleRatio, statsLabel).toBeGreaterThan(0.04);
  expect(stats.brightRatio, statsLabel).toBeGreaterThan(0.006);
  expect(stats.colorfulRatio, statsLabel).toBeGreaterThan(0.006);
}

test.describe("Showcase visual", () => {
  test.describe.configure({ timeout: 120_000 });

  test("动效首屏截图不是黑屏或空帧 @showcase-smoke @showcase-budget", async ({ page }, testInfo) => {
    const problems = collectBrowserProblems(page);
    const assetLoads = collectShowcaseAssetLoads(page);

    if (testInfo.project.name === "chromium-reduced-motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
    }

    await expectShowcaseVisualFrame(page);

    const assetLoadLabel = JSON.stringify(assetLoads);
    const loadedFormats = new Set(assetLoads.map((load) => load.format));
    const measuredBytes = getMeasuredShowcaseAssetBytes(assetLoads);

    expect(assetLoads.length, assetLoadLabel).toBeGreaterThanOrEqual(2);
    expect(loadedFormats.has("png"), assetLoadLabel).toBe(false);
    expect(assetLoads.every((load) => load.bytes !== null), assetLoadLabel).toBe(true);
    expect(measuredBytes, assetLoadLabel).toBeLessThanOrEqual(SHOWCASE_BACKGROUND_BUDGET_BYTES);
    expect(problems).toEqual([]);
  });

  test("二进制情书模式切换后不是黑屏或空帧 @showcase-visual", async ({ page }, testInfo) => {
    const problems = collectBrowserProblems(page);

    if (testInfo.project.name === "chromium-reduced-motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
    }

    await expectShowcaseVisualFrame(page, { variant: "love-letter" });
    await expect(page.locator("#showcase .showcase-love-letter")).toBeVisible();
    await expect(getLoveLetterVariant(page)).toHaveAttribute("aria-checked", "true", { timeout: 10_000 });

    if (testInfo.project.name === "chromium") {
      await page.waitForFunction(
        () => {
          const activeStep = document.querySelector(".showcase-sequence-step[aria-current='step']");
          const activeLabel = activeStep?.textContent?.replace(/\s+/g, " ").trim() ?? "";

          return activeLabel.length > 0 && !activeLabel.includes("开信");
        },
        undefined,
        { timeout: 12_000 }
      );
    }

    expect(problems).toEqual([]);
  });

  test("二进制情书布局不会重叠或透明 @showcase-visual", async ({ page }, testInfo) => {
    const problems = collectBrowserProblems(page);

    if (testInfo.project.name === "chromium-reduced-motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
    }

    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await waitForShowcaseReady(page);

    const loveLetterVariant = getLoveLetterVariant(page);

    await activateControl(loveLetterVariant);
    await expect(loveLetterVariant).toHaveAttribute("aria-checked", "true", { timeout: 10_000 });
    await page.locator("#showcase .showcase-love-letter").waitFor({ state: "visible" });
    await page.waitForFunction(() => {
      const canvas = document.querySelector(".showcase-binary-canvas") as HTMLCanvasElement | null;
      const rect = canvas?.getBoundingClientRect();

      return Boolean(canvas && rect && rect.width > 0 && rect.height > 0 && canvas.width > 0 && canvas.height > 0);
    });

    const layout = await page.evaluate(() => {
      const loveLetter = document.querySelector("#showcase .showcase-love-letter");
      const workbench = document.querySelector("#showcase .showcase-workbench-rise");
      const panel = document.querySelector("#showcase-panel");
      const sequenceRail = document.querySelector(".showcase-sequence-rail");
      const binaryCanvas = document.querySelector(".showcase-binary-canvas") as HTMLCanvasElement | null;
      const binaryRailItemCount = document.querySelectorAll(".showcase-love-letter-decode-rail span").length;

      function rectFor(element: Element | null) {
        if (!element) return null;

        const rect = element.getBoundingClientRect();

        return {
          bottom: rect.bottom,
          documentBottom: rect.bottom + window.scrollY,
          documentTop: rect.top + window.scrollY,
          height: rect.height,
          top: rect.top,
          width: rect.width,
        };
      }

      const loveRect = rectFor(loveLetter);
      const workbenchRect = rectFor(workbench);
      const panelRect = rectFor(panel);
      const sequenceRect = rectFor(sequenceRail);
      const canvasRect = rectFor(binaryCanvas);
      const panelOpacity = panel ? Number.parseFloat(window.getComputedStyle(panel).opacity) : 0;
      const canvasOpacity = binaryCanvas
        ? Number.parseFloat(window.getComputedStyle(binaryCanvas).opacity)
        : 0;

      return {
        binaryRailItemCount,
        canvasBitmapHeight: binaryCanvas?.height ?? 0,
        canvasBitmapWidth: binaryCanvas?.width ?? 0,
        canvasOpacity,
        canvasRect,
        innerHeight: window.innerHeight,
        isMobile: window.innerWidth < 768,
        loveRect,
        panelOpacity,
        panelRect,
        sequenceRect,
        workbenchRect,
      };
    });

    expect(layout.loveRect).not.toBeNull();
    expect(layout.workbenchRect).not.toBeNull();
    expect(layout.panelRect).not.toBeNull();
    expect(layout.sequenceRect).not.toBeNull();
    expect(layout.canvasRect).not.toBeNull();

    const loveRect = layout.loveRect!;
    const workbenchRect = layout.workbenchRect!;
    const panelRect = layout.panelRect!;
    const sequenceRect = layout.sequenceRect!;
    const canvasRect = layout.canvasRect!;

    expect(workbenchRect.documentTop - loveRect.documentBottom).toBeGreaterThanOrEqual(8);
    expect(layout.panelOpacity).toBeGreaterThan(0.98);
    expect(layout.canvasOpacity).toBeGreaterThan(0.95);
    expect(panelRect.width).toBeGreaterThan(280);
    expect(panelRect.height).toBeGreaterThan(320);
    expect(sequenceRect.width).toBeGreaterThan(240);
    expect(canvasRect.width).toBeGreaterThan(280);
    expect(canvasRect.height).toBeGreaterThan(320);
    expect(layout.canvasBitmapWidth).toBeGreaterThan(280);
    expect(layout.canvasBitmapHeight).toBeGreaterThan(320);
    expect(layout.binaryRailItemCount).toBeLessThanOrEqual(4);

    if (layout.isMobile) {
      await page.evaluate(() => {
        const element = document.querySelector("#showcase .showcase-love-letter");
        const rect = element?.getBoundingClientRect();

        if (!rect) return;

        window.scrollTo({
          top: Math.max(0, rect.top + window.scrollY - 72),
          behavior: "instant",
        });
      });
      await page.waitForTimeout(250);

      const mobilePreviewTop = await page.evaluate(() => {
        const element = document.querySelector("#showcase .showcase-workbench-rise");

        return element?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      });

      expect(mobilePreviewTop).toBeLessThan(layout.innerHeight * 0.92);
    }

    expect(problems).toEqual([]);
  });

  test("二进制情书独立画面可以直接进入并自动播放 @showcase-smoke @showcase-visual", async ({ page }, testInfo) => {
    const problems = collectBrowserProblems(page);

    if (testInfo.project.name === "chromium-reduced-motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
    }

    if (testInfo.project.name === "chromium") {
      await page.goto("/", { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await waitForShowcaseReady(page);
      const loveLetterVariant = getLoveLetterVariant(page);

      await activateControl(loveLetterVariant);
      await expect(loveLetterVariant).toHaveAttribute("aria-checked", "true", { timeout: 10_000 });
      await expect(page.getByRole("link", { name: "进入独立画面" })).toHaveAttribute(
        "href",
        "/showcase/binary-love-letter"
      );
      await page.goto("/showcase/binary-love-letter", { waitUntil: "load" });
      await expect(page).toHaveURL(/\/showcase\/binary-love-letter$/);
    } else {
      await page.goto("/showcase/binary-love-letter", { waitUntil: "load" });
    }
    await page.evaluate(() => document.fonts.ready);

    const experience = page.locator("#binary-love-letter-experience");

    await expect(experience).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole("heading", { name: "Binary Love Letter" })).toBeVisible();
    await expect(page.locator(".binary-letter-back")).toBeVisible();
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const canvas = document.querySelector<HTMLCanvasElement>(
              "#binary-love-letter-experience .showcase-binary-canvas"
            );
            const rect = canvas?.getBoundingClientRect();

            return Math.min(rect?.width ?? 0, rect?.height ?? 0, canvas?.width ?? 0, canvas?.height ?? 0);
          }),
        { timeout: 20_000 }
      )
      .toBeGreaterThan(320);
    await page.waitForTimeout(700);

    const stats = await getLoveLetterCanvasVisualStats(
      page,
      "#binary-love-letter-experience .showcase-binary-canvas"
    );
    const statsLabel = JSON.stringify(stats);

    expect(stats).not.toBeNull();
    expect(stats!.width, statsLabel).toBeGreaterThan(320);
    expect(stats!.height, statsLabel).toBeGreaterThan(320);
    expect(stats!.averageLuminance, statsLabel).toBeGreaterThan(4);
    expect(stats!.visibleRatio, statsLabel).toBeGreaterThan(0.04);
    expect(stats!.brightRatio, statsLabel).toBeGreaterThan(0.006);
    expect(stats!.colorfulRatio, statsLabel).toBeGreaterThan(0.006);

    if (testInfo.project.name === "chromium") {
      await page.waitForFunction(
        () => document.querySelector("#binary-love-letter-experience")?.getAttribute("data-scene") !== "portal",
        undefined,
        { timeout: 20_000 }
      );
    }

    expect(problems).toEqual([]);
  });

  test("光影序章独立画面可以直接进入并自动播放 @showcase-smoke @showcase-visual", async ({ page }, testInfo) => {
    const problems = collectBrowserProblems(page);

    if (testInfo.project.name === "chromium-reduced-motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
    }

    if (testInfo.project.name === "chromium") {
      await page.goto("/", { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await waitForShowcaseReady(page);
      const entryLink = page.locator("#showcase .showcase-showreel .showcase-showreel-enter-link");

      await expect(entryLink).toHaveAttribute("href", "/showcase/cinematic-prelude", { timeout: 10_000 });
      await page.goto("/showcase/cinematic-prelude", { waitUntil: "load" });
      await expect(page).toHaveURL(/\/showcase\/cinematic-prelude$/);
    } else {
      await page.goto("/showcase/cinematic-prelude", { waitUntil: "load" });
    }
    await page.evaluate(() => document.fonts.ready);

    const experience = page.locator("#cinematic-prelude-experience");

    await expect(experience).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole("heading", { name: "光影入幕，万象生辉" })).toBeVisible();
    await expect(page.locator(".cinematic-prelude-back")).toBeVisible();
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const canvas = document.querySelector<HTMLCanvasElement>(
              "#cinematic-prelude-experience .showcase-cinematic-canvas"
            );
            const rect = canvas?.getBoundingClientRect();

            return Math.min(rect?.width ?? 0, rect?.height ?? 0, canvas?.width ?? 0, canvas?.height ?? 0);
          }),
        { timeout: 20_000 }
      )
      .toBeGreaterThan(320);
    await page.waitForTimeout(700);

    const stats = await getLoveLetterCanvasVisualStats(
      page,
      "#cinematic-prelude-experience .showcase-cinematic-canvas"
    );
    const statsLabel = JSON.stringify(stats);

    expect(stats).not.toBeNull();
    expect(stats!.width, statsLabel).toBeGreaterThan(320);
    expect(stats!.height, statsLabel).toBeGreaterThan(320);
    expect(stats!.averageLuminance, statsLabel).toBeGreaterThan(4);
    expect(stats!.visibleRatio, statsLabel).toBeGreaterThan(0.04);
    expect(stats!.brightRatio, statsLabel).toBeGreaterThan(0.006);
    expect(stats!.colorfulRatio, statsLabel).toBeGreaterThan(0.006);

    if (testInfo.project.name === "chromium") {
      await page.waitForFunction(
        () => document.querySelector("#cinematic-prelude-experience")?.getAttribute("data-scene") !== "portal",
        undefined,
        { timeout: 20_000 }
      );
    }

    expect(problems).toEqual([]);
  });

  test("二进制情书工作台可以写入、加密、寄出和生成海报 @showcase-workbench", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium", "下载和完整互动只在桌面 Chromium 覆盖");
    testInfo.setTimeout(240_000);

    const problems = collectBrowserProblems(page);

    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await waitForShowcaseReady(page);
    const loveLetterVariant = getLoveLetterVariant(page);

    await activateControl(loveLetterVariant);
    await expect(loveLetterVariant).toHaveAttribute("aria-checked", "true", { timeout: 10_000 });

    const showcase = page.locator("#showcase");
    const loveLetter = showcase.locator(".showcase-love-letter");

    await scrollWorkbenchIntoActionView(page);
    await setTextareaValue(page, "#showcase-letter-message", "愿所有热爱都有回响");
    await expect(loveLetter).toHaveAttribute("data-letter-stage", "write");
    await expect(showcase.locator(".showcase-love-letter-paper-message")).toContainText("愿所有热爱都有回响");

    await activateControl(showcase.locator(".showcase-letter-stage-switch").getByRole("radio", { name: "加密", exact: true }));
    await expect(loveLetter).toHaveAttribute("data-letter-stage", "encrypt");
    await waitForRenderFrame(page);

    await clickElementByText(page, "#showcase .showcase-letter-send-button", "寄出情书");
    await expect(loveLetter).toHaveAttribute("data-letter-stage", "send");
    await expect(loveLetter).toHaveAttribute("data-letter-climax", /[1-9]/);
    await expect(showcase.locator(".showcase-love-letter-send-burst")).toHaveCount(1);
    await waitForRenderFrame(page);

    await page.evaluate(() => {
      const targetWindow = window as Window & {
        __showcasePosterDownload?: {
          blobSize?: number;
          blobType?: string;
          canvasHeight?: number;
          canvasWidth?: number;
          download?: string;
          href?: string;
          requestedType?: string;
        };
      };
      HTMLCanvasElement.prototype.toBlob = function capturePosterBlob(callback, type) {
        targetWindow.__showcasePosterDownload = {
          ...targetWindow.__showcasePosterDownload,
          canvasHeight: this.height,
          canvasWidth: this.width,
          requestedType: type,
        };
        callback(new Blob([new Uint8Array(2048)], { type: type ?? "image/png" }));
      };
      URL.createObjectURL = (object) => {
        if (object instanceof Blob) {
          targetWindow.__showcasePosterDownload = {
            ...targetWindow.__showcasePosterDownload,
            blobSize: object.size,
            blobType: object.type,
          };
        }

        return "blob:showcase-poster-test";
      };

      HTMLAnchorElement.prototype.click = function capturePosterDownload() {
        targetWindow.__showcasePosterDownload = {
          ...targetWindow.__showcasePosterDownload,
          download: this.download,
          href: this.href,
        };
      };
    });
    const posterClick = await page.evaluate(() => {
      const targetWindow = window as Window & {
        __showcasePosterDownload?: {
          blobSize?: number;
          blobType?: string;
          canvasHeight?: number;
          canvasWidth?: number;
          download?: string;
          href?: string;
          requestedType?: string;
        };
      };
      const button = Array.from(
        document.querySelectorAll<HTMLButtonElement>("#showcase .showcase-letter-action-row button")
      ).find((item) => item.textContent?.replace(/\s+/g, " ").trim() === "生成海报");

      button?.scrollIntoView({ behavior: "instant", block: "center", inline: "nearest" });
      button?.click();

      return {
        clicked: Boolean(button),
        download: targetWindow.__showcasePosterDownload ?? null,
      };
    });

    expect(posterClick.clicked).toBe(true);
    expect(posterClick.download).toMatchObject({
      blobType: "image/png",
      download: "binary-love-letter-poster.png",
      requestedType: "image/png",
    });
    const posterDownload = posterClick.download;

    expect(posterDownload?.blobSize ?? 0).toBeGreaterThan(1000);
    expect(posterDownload?.canvasWidth ?? 0).toBe(1600);
    expect(posterDownload?.canvasHeight ?? 0).toBe(1000);
    await waitForRenderFrame(page);
    expect(problems).toEqual([]);
  });
});

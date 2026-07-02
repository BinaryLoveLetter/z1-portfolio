import { createRequire } from "node:module";
import { afterEach, describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const configPath = require.resolve("./next.config.js");

function loadNextConfig() {
  delete require.cache[configPath];
  return require("./next.config.js");
}

describe("next.config", () => {
  afterEach(() => {
    delete require.cache[configPath];
  });

  it("保留基础 Next 配置", () => {
    const nextConfig = loadNextConfig();

    expect(nextConfig.reactStrictMode).toBe(true);
    expect(nextConfig.poweredByHeader).toBe(false);
    expect(nextConfig.images.remotePatterns).toContainEqual({
      protocol: "https",
      hostname: "images.unsplash.com",
    });
  });

  it("安全响应头由 middleware 统一注入", () => {
    const nextConfig = loadNextConfig();

    expect(nextConfig.headers).toBeUndefined();
  });
});

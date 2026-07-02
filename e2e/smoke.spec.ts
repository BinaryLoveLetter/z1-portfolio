import { expect, test, type Page } from "@playwright/test";

type BrowserProblem = {
  source: "console" | "page";
  message: string;
};

const smokeRoutes = [
  { path: "/", heading: /把想法做成/ },
  { path: "/apps/writ", heading: "Writ 写作工具" },
  { path: "/creations/image-archive", heading: "图片作品集" },
] as const;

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
  await locator.waitFor({ state: "visible" });
  await locator.dispatchEvent("click");
}

function getPolicyDirective(policy: string, name: string) {
  const directive = policy.split("; ").find((entry) => entry.startsWith(`${name} `));

  expect(directive).toBeDefined();
  return directive as string;
}

test.describe("站点 smoke @site-smoke", () => {
  test("返回 CSP nonce 和基础安全响应头", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    const contentSecurityPolicy = headers["content-security-policy"];

    expect(response.ok()).toBe(true);
    expect(contentSecurityPolicy).toContain("default-src 'self'");
    expect(contentSecurityPolicy).toContain("frame-ancestors 'none'");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");

    const scriptSrc = getPolicyDirective(contentSecurityPolicy, "script-src");

    expect(scriptSrc).toContain("'nonce-");

    if (process.env.PLAYWRIGHT_EXPECT_STRICT_CSP) {
      expect(scriptSrc).not.toContain("'unsafe-inline'");
      expect(scriptSrc).not.toContain("'unsafe-eval'");
    }
  });

  for (const route of smokeRoutes) {
    test(`渲染 ${route.path}`, async ({ page }) => {
      const problems = collectBrowserProblems(page);

      await page.goto(route.path);

      await expect(page.getByRole("heading", { name: route.heading })).toBeVisible();
      if (route.path === "/") {
        const mainNav = page.getByRole("navigation", { name: "主导航" });

        await expect(page.getByRole("heading", { name: "动效艺境" })).toBeVisible({ timeout: 30_000 });
        await mainNav.getByRole("link", { name: "动效" }).click();
        await expect(page).toHaveURL(/#showcase$/);
        await expect(page.locator("#showcase")).toBeInViewport();
        await activateControl(page.getByRole("tab", { name: /交互反馈/ }));
        await expect(page.getByRole("heading", { name: "控件状态完整打磨" })).toBeVisible({ timeout: 30_000 });
      }
      expect(problems).toEqual([]);
    });
  }

  test("移动端菜单可以打开联系表单并提交", async ({ page }) => {
    test.skip(Boolean(process.env.PLAYWRIGHT_SKIP_CONTACT_SUBMIT), "生产 smoke 不提交联系表单");

    const problems = collectBrowserProblems(page);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await page.getByRole("button", { name: "打开菜单" }).click();

    const mobileMenu = page.getByRole("dialog", { name: "移动端导航菜单" });
    await expect(mobileMenu).toBeVisible();

    await mobileMenu.getByRole("link", { name: "联系" }).click();

    const form = page.locator("#contact-form");
    await expect(form).toBeVisible();

    await page.getByLabel("姓名").fill("E2E 用户");
    await page.getByLabel("邮箱").fill("e2e@example.com");
    await page.getByLabel("消息").fill("这是一条来自 Playwright 的自动化 smoke 测试消息。");
    await page.getByRole("button", { name: "发送消息" }).click();

    await expect(page.getByRole("status")).toContainText("消息发送成功，我会尽快回复您。");
    expect(problems).toEqual([]);
  });
});

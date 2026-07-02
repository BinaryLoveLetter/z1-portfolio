import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import type { Result } from "axe-core";

const axeTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const blockingImpacts = new Set(["critical", "serious"]);

function formatAxeTarget(target: Result["nodes"][number]["target"]) {
  return target.map((item) => (typeof item === "string" ? item : JSON.stringify(item))).join(" ");
}

async function expectNoBlockingA11yViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
  const blockingViolations = results.violations
    .filter((violation) => blockingImpacts.has(violation.impact ?? ""))
    .map((violation) => ({
      help: violation.help,
      id: violation.id,
      impact: violation.impact,
      targets: violation.nodes.slice(0, 3).map((node) => formatAxeTarget(node.target)),
    }));

  expect(blockingViolations).toEqual([]);
}

test.describe("自动无障碍审计", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("首页没有 serious 或 critical 级别违规", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /把想法做成/ })).toBeVisible();

    await expectNoBlockingA11yViolations(page);
  });

  test("移动端导航菜单没有 serious 或 critical 级别违规", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "打开菜单" }).click();
    await expect(page.getByRole("dialog", { name: "移动端导航菜单" })).toBeVisible();

    await expectNoBlockingA11yViolations(page);
  });

  test("联系表单错误状态没有 serious 或 critical 级别违规", async ({ page }) => {
    await page.goto("/#contact");
    const form = page.locator("#contact-form");

    await expect(form).toBeVisible();
    await expect(form).toHaveAttribute("data-ready", "true");
    await form.evaluate((element) => {
      (element as HTMLFormElement).requestSubmit();
    });
    await expect(page.locator("#contact-name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByRole("alert").filter({ hasText: "请输入您的姓名" })).toBeVisible();

    await expectNoBlockingA11yViolations(page);
  });
});

import { test, expect } from "@playwright/test";
import { instant } from "@next/playwright";

test("question page is instant from a topic list", async ({ page }) => {
  await page.goto("/topics/react");
  await instant(page, async () => {
    await page.click('a[href="/q/1"]');
    // the question itself is cached: it must be in the instant shell
    await expect(page.locator("article.detail h1")).toBeVisible();
  });
});

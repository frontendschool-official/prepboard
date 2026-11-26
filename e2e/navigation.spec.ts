import { test, expect } from "@playwright/test";
import { instant } from "@next/playwright";

test.beforeEach(async ({ context }) => {
  await context.addCookies([{ name: "user", value: "devesh", url: "http://localhost:3000" }]);
});

test("progress page is instant on a client navigation", async ({ page }) => {
  await page.goto("/");
  await instant(page, async () => {
    await page.click('header a[href="/progress"]');
    await page.waitForURL("**/progress");
    // the shell must be there immediately...
    await expect(page.getByRole("heading", { name: "Your progress" })).toBeVisible();
    await expect(page.getByText("Loading stats…")).toBeVisible();
    // ...and the per-user data must NOT be (it streams in after)
    await expect(page.getByText("accuracy")).toHaveCount(0);
  });
  await expect(page.getByText("accuracy")).toBeVisible();
});

test("topic page is instant on a client navigation", async ({ page }) => {
  await page.goto("/");
  await instant(page, async () => {
    await page.click('header a[href="/topics/react"]');
    await page.waitForURL("**/topics/react");
    // <Link prefetch> resolved the params ahead of the click, so the content is already here
    await expect(page.getByRole("heading", { name: "React", exact: true })).toBeVisible();
  });
});

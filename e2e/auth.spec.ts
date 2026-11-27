import { test, expect, type Page } from "@playwright/test";

async function signIn(page: Page, user: string, password: string) {
  await page.getByLabel("Username").fill(user);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

test("admin reports: login, then back to where you were", async ({ page }) => {
  await page.goto("/admin/reports");
  await expect(page).toHaveURL(/\/login\?next=%2Fadmin%2Freports/);
  await signIn(page, "devesh", "prepboard-admin");
  await expect(page).toHaveURL(/\/admin\/reports$/);
  await expect(page.getByRole("heading", { name: /^Revenue,/ })).toBeVisible();
});

test("a normal user gets 403 on admin reports", async ({ page }) => {
  await page.goto("/login?next=/admin/reports");
  await signIn(page, "ananya", "prepboard-user");
  await expect(page.getByRole("heading", { name: "You don't have access to this page" })).toBeVisible();
});

test("a wrong password shows an error and keeps the username", async ({ page }) => {
  await page.goto("/login");
  await signIn(page, "devesh", "wrong");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByLabel("Username")).toHaveValue("devesh");
});

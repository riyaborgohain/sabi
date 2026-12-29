import { expect, test } from "@playwright/test";

test("root shell loads with zero horizontal scroll", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#app-shell")).toBeAttached();
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);
});

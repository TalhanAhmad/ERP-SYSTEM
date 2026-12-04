import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("password visibility supports keyboard entry without submitting and masks before real Finance sign-in", async ({
  page,
}) => {
  const password = "Synthetic-browser-test-only-9#";
  let signIns = 0;
  page.on("request", (request) => {
    if (request.url().endsWith("/api/session/sign-in")) signIns++;
  });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/login");
  await page.getByLabel("Work email").fill("e2e.finance@example.test");
  const input = page.getByLabel("Password", { exact: true });
  await input.fill(password);
  await expect(input).toHaveAttribute("type", "password");
  await page
    .getByRole("button", { name: "Show password", exact: true })
    .focus();
  await page.keyboard.press("Enter");
  await expect(input).toHaveAttribute("type", "text");
  await expect(input).toHaveValue(password);
  await expect(input).toHaveAttribute("autocomplete", "current-password");
  await expect(page).toHaveURL(/\/login$/);
  expect(signIns).toBe(0);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page
    .getByRole("button", { name: "Hide password", exact: true })
    .click();
  await expect(input).toHaveAttribute("type", "password");
  await expect(input).toHaveValue(password);
  await page
    .getByRole("button", { name: "Show password", exact: true })
    .click();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/api/session/sign-in", async (route) => {
    await gate;
    await route.continue();
  });
  try {
    const requestPromise = page.waitForRequest("**/api/session/sign-in");
    await page.getByRole("button", { name: "Sign in to workspace" }).click();
    const request = await requestPromise;
    expect(request.postDataJSON().password).toBe(password);
    await expect(input).toHaveAttribute("type", "password");
    await expect(
      page.getByRole("button", { name: "Show password", exact: true }),
    ).toBeDisabled();
    expect(signIns).toBe(1);
    release();
    await expect(page).toHaveURL(/\/dashboard$/);
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Finance", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "Finance overview", exact: true }),
    ).toBeVisible();
  } finally {
    release();
  }
});

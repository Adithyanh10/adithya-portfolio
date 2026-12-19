import { expect, test } from "@playwright/test";

test("portfolio sections, navigation, and contact form work in this browser", async ({ page }, testInfo) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "ADITHYA N H" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Abstract animated 3D avatar space" })).toBeVisible({ timeout: 20_000 });

  if (testInfo.project.name.startsWith("mobile")) {
    const menu = page.getByRole("button", { name: "Open navigation menu" });
    await expect(menu).toBeVisible();
    await menu.click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Projects" }).click();
  } else {
    await page.goto("/#projects");
  }

  await expect(page.locator("#projects")).toBeInViewport();
  await expect(page.locator('#projects a[href="/projects/wildguard-ai"]')).toBeVisible();

  await page.goto("/#contact");
  await expect(page.getByLabel("Name")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

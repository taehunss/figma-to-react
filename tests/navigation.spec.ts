import { test, expect } from "@playwright/test";

for (const entry of ["sidebar", "top navigation", "search", "deep link"] as const) {
  test(`Chart keeps the component sidebar via ${entry}`, async ({ page }) => {
    await page.goto(entry === "deep link" ? "/?story=chart" : "/");
    const sidebar = page.getByRole("navigation", { name: "컴포넌트 목록", exact: true });

    if (entry === "sidebar") {
      await sidebar.getByRole("button", { name: "Chart", exact: true }).click();
    } else if (entry === "top navigation") {
      await page.getByRole("navigation", { name: "주 네비게이션" })
        .getByRole("button", { name: "Charts", exact: true }).click();
    } else if (entry === "search") {
      await page.getByRole("button", { name: "문서 검색 열기" }).click();
      await page.getByPlaceholder("Search components, foundation, charts...").fill("Chart");
      await page.getByRole("option", { name: "Chart (Area · Bar · Line · Pie · Radar · Radial · Tooltips)" }).click();
    }

    await expect(page.getByRole("heading", { name: "Chart", exact: true })).toBeVisible();
    await expect(sidebar).toBeVisible();
    await expect(sidebar.getByRole("button", { name: "Chart", exact: true }))
      .toHaveAttribute("data-active", "true");
    await sidebar.getByRole("button", { name: "Button", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
  });
}

test("Chart keeps the mobile component menu available", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?story=chart");

  const trigger = page.getByRole("button", { name: "컴포넌트 목록 열기" });
  await expect(trigger).toBeVisible();
  await trigger.click();
  const sidebar = page.getByRole("navigation", { name: "컴포넌트 목록", exact: true });
  await expect(sidebar).toBeVisible();
  await sidebar.getByRole("button", { name: "Chart", exact: true }).click();
  await expect(sidebar).not.toBeVisible();
  await expect(page.getByRole("heading", { name: "Chart", exact: true })).toBeVisible();

  await trigger.click();
  await sidebar.getByRole("button", { name: "Button", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
  await expect(sidebar).not.toBeVisible();
});

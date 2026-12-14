import { test, expect } from "@playwright/test";

test("all navigation links, anchors and article links resolve", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/");
  const urls = await page
    .locator(".sidebar a")
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
  expect(urls).toContain("/help/");
  const ids = new Map<string, string[]>();
  const links: string[] = [];
  for (const url of urls) {
    const response = await page.goto(url);
    expect(response?.status(), url).toBe(200);
    await expect(page.locator(".sidebar [aria-current]")).toHaveAttribute("href", url);
    await expect(page.locator("h1")).toHaveCount(1);
    ids.set(url, await page.locator("h2[id]").evaluateAll((nodes) => nodes.map((n) => n.id)));
    links.push(
      ...(await page.locator("main a, .outline a").evaluateAll((nodes) =>
        nodes
          .map((a) => new URL((a as HTMLAnchorElement).href))
          .filter((u) => u.origin === location.origin)
          .map((u) => u.pathname + u.hash),
      )),
    );
    await page.setViewportSize({ width: 320, height: 720 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(320);
    await page.setViewportSize({ width: 1280, height: 820 });
  }
  for (const link of links) {
    const [path, anchor] = link.split("#");
    expect(ids.has(path), link).toBe(true);
    if (anchor) expect(ids.get(path), link).toContain(anchor);
  }
});

test("keyboard search reaches a section, handles no matches and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search documentation" }).click();
  const input = page.getByRole("combobox");
  await input.fill("missing-xxx");
  await expect(page.getByRole("status")).toContainText("No results");
  await input.fill("check the round");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/api\/#check-the-round$/);
  await expect(page.locator("#check-the-round")).toBeInViewport();
  await expect(input).toBeHidden();
  await page.keyboard.press("Control+k");
  await expect(input).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(input).toBeHidden();
});

test("mobile reader can navigate, persist a theme and copy Markdown", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Get help" }).click();
  await expect(page).toHaveURL(/\/help\/$/);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Copy page" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("# Get help");
});

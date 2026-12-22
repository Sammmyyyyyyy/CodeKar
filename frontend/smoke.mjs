import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("request", (r) => {
    if (r.url().includes("/api/")) errors.push(r.url());
  });
  const base = "http://127.0.0.1:8094/";
  const response = await page.goto(base + "#home");
  expect(response.headers()["content-security-policy"]).toContain(
    "script-src 'self'",
  );
  await page.click("#theme");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.waitForTimeout(700);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.click("#theme");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.focus(".mobile-toggle");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await expect(page.locator(".mobile-toggle")).toBeFocused();
  for (const [route, selector] of Object.entries({
    login: ".google:disabled",
    signup: "#email-row",
    problems: 'a[href="#problem/two-sum"]',
    dashboard: ".metrics",
    profile: ".awards",
    battles: "#extra form",
    tournaments: "#extra form",
    history: "#records",
    "problem/two-sum": "#monaco .view-lines",
  })) {
    await page.goto(base + "#" + route);
    await page.locator(selector).first().waitFor();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390);
  }
  await page.locator("#lang").selectOption("CPP");
  await page.locator("#monaco .view-lines").waitFor();
  await page.getByRole("button", { name: "Submissions", exact: true }).click();
  await page.locator("#studio #records").waitFor();
  await page.goto(base + "#problems");
  await page.getByRole("searchbox").fill("no-such-problem");
  await page.getByText(/No matches/).waitFor();
  await page.getByText("Clear all").click();
  await page.getByRole("button", { name: "Filters" }).click();
  await page.locator("dialog").getByText("EASY", { exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#library tbody .HARD")).toHaveCount(0);
  expect(errors).toEqual([]);
} finally {
  await browser.close();
}

import { expect, test } from "@playwright/test";

// Keep tests independent of external services, including the live visit counter.
test.beforeEach(async ({ page, baseURL }) => {
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/api/")) {
      return route.fulfill({ json: { totalVisits: 123 } });
    }
    return url.origin === baseURL ? route.continue() : route.abort();
  });
});

const pages = [
  ["About", "About Me"],
  ["Experience", "Work Experience"],
  ["Projects", "Projects"],
  ["Certifications", "Certifications"],
  ["Contact", "Message Me"],
  ["Home", "Tech Stack"],
];

for (const width of [1280, 390]) {
  test(`navigation and responsive layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation");
    const toggle = nav.getByRole("button", { name: "Toggle navigation" });
    const mobile = width === 390;
    await expect(toggle).toHaveCount(mobile ? 1 : 0);

    for (const [label, heading] of pages) {
      if (mobile) await toggle.click();
      await nav.getByRole("link", { name: label, exact: true }).click();
      if (mobile) await expect(nav.locator("#basic-navbar-nav")).toBeHidden();
      await expect(nav.locator('[aria-current="page"]')).toHaveText(label);
      await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
      await expect(page.getByRole("contentinfo")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

      if (label === "Projects") {
        const cards = page.locator(".featured-project");
        await expect(cards).toHaveCount(2);
        await expect.poll(() => cards.locator("img").evaluateAll(images =>
          images.filter(image => image.naturalWidth > 0).length
        )).toBe(2);
        const [first, second] = await cards.evaluateAll(items =>
          items.map(item => item.getBoundingClientRect().top)
        );
        if (mobile) expect(second).toBeGreaterThan(first);
        else expect(second).toBe(first);
      }
    }
  });
}

test("direct links, browser history and unknown routes", async ({ page }) => {
  await page.goto("/#/experience");
  await expect(page.locator("#experience")).toBeVisible();
  await page.getByRole("link", { name: "Certifications" }).click();
  await expect(page.locator("#certifications")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#experience")).toBeVisible();
  await page.goForward();
  await page.reload();
  await expect(page.locator("#certifications")).toBeVisible();
  await page.goto("/#/unknown");
  await expect(page.locator("#hero")).toBeVisible();
});

test("a failed page download leaves navigation available and reload recovers", async ({ page }) => {
  const projectsScript = "**/assets/Projects-*.js";
  await page.route(projectsScript, route => route.abort());
  await page.goto("/#/projects");
  const alert = page.getByRole("alert");
  await expect(alert).toContainText("This page couldn’t load");
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page.locator("#about")).toBeVisible();
  await page.goBack();
  await expect(alert).toBeVisible();
  await page.unroute(projectsScript);
  await alert.getByRole("button", { name: "Reload page" }).click();
  await expect(page.locator("#projects")).toBeVisible();
});

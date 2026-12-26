import { test } from "@playwright/test";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = fileURLToPath(new URL("../../screenshot", import.meta.url));

const PAGES = [
  { slug: "01-homepage", path: "/" },
  { slug: "02-article", path: "/markdown.html" }
];

const THEMES = ["light", "dark"] as const;

for (const page of PAGES) {
  for (const theme of THEMES) {
    test(`${page.slug}-${theme}`, async ({ page: browserPage }) => {
      // Set the preference before the app's inline script runs, so there's
      // no flash of the wrong theme and no need to click the toggle.
      await browserPage.addInitScript((value) => {
        window.localStorage.setItem("vitepress-theme-appearance", value);
      }, theme);

      await browserPage.goto(page.path);
      await browserPage.waitForLoadState("networkidle");

      await browserPage.screenshot({
        path: path.join(OUT_DIR, `${page.slug}-${theme}.png`),
        fullPage: true
      });
    });
  }
}
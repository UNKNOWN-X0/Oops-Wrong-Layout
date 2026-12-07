// Browser tests: both pages in Chromium and WebKit (the main user browses in
// Safari) at phone, tablet and desktop widths. The site is served as plain
// files, exactly as GitHub Pages serves it.
import { defineConfig } from "@playwright/test";

const widths = { phone: 390, tablet: 820, desktop: 1440 };
const engines = ["chromium", "webkit"];

export default defineConfig({
  testDir: "./specs",
  fullyParallel: true,
  // WebKit starves under more parallel browsers than this and heavy tests time
  // out without anything being wrong (#62); CI runners have two cores anyway
  workers: process.env.CI ? 2 : 3,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: "http://127.0.0.1:8798", trace: "retain-on-failure" },
  // Width only matters for layout (#67). Every test runs at desktop width;
  // phone skips tests tagged @desktop-only (width can't change their result);
  // tablet runs only tests tagged @layout. Both engines run everywhere.
  projects: engines.flatMap((browserName) =>
    Object.entries(widths).map(([size, width]) => ({
      name: `${browserName}-${size}`,
      use: { browserName, viewport: { width, height: 1000 }, hasTouch: size === "phone" },
      ...(size === "phone" && { grepInvert: /@desktop-only/ }),
      ...(size === "tablet" && { grep: /@layout/ }),
    })),
  ),
  webServer: {
    command: "python3 -m http.server 8798 --bind 127.0.0.1 --directory ../..",
    url: "http://127.0.0.1:8798/index.html",
    reuseExistingServer: !process.env.CI,
    stdout: "ignore",
    stderr: "ignore", // http.server logs every request
  },
});

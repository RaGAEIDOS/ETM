import { test, expect } from "@playwright/test";
import { seedMaryamDone, waitHydrated } from "./helpers/ui";

/**
 * Regression: YouTube's IFrame API replaces the styled mount node with a plain
 * fixed-size iframe (640x360). The player must still fill its 16:9 frame.
 *
 * The real API is network-blocked in CI, so the script is stubbed with the same
 * DOM behaviour: replace the mount node with an iframe carrying fixed width and
 * height attributes. `.etm-video-frame` must override those attributes.
 */

const CASES = [
  ["cs50x", "/cs50x/intro"],
  ["freecodecamp", "/freecodecamp/fcc-el-01"],
  ["elzero-web", "/elzero-web/html-001"],
  ["english", "/english/001"],
  ["linux", "/linux/lnx-01"],
  ["anahr", "/anahr/numbers/numbers-01"],
  ["islamic-studies", "/islamic-studies/islam-essentials-01"],
  ["bigdata", "/bigdata/bd-01"],
  ["crash-courses", "/crash-courses/ccs-01"],
] as const;

const STUB = `
  window.YT = {
    Player: class {
      constructor(element, options) {
        const iframe = document.createElement("iframe");
        iframe.width = "640";
        iframe.height = "360";
        iframe.title = (options && options.videoId) || "mock player";
        element.parentNode.replaceChild(iframe, element);
        this.iframe = iframe;
        const events = options && options.events;
        setTimeout(() => events && events.onReady && events.onReady(), 0);
      }
      getIframe() { return this.iframe; }
      seekTo() {}
      getCurrentTime() { return 0; }
      getDuration() { return 600; }
      setPlaybackRate() {}
      destroy() {}
    },
  };
  setTimeout(() => {
    if (window.onYouTubeIframeAPIReady) window.onYouTubeIframeAPIReady();
  }, 0);
`;

test.describe("every video player fills its 16:9 frame", () => {
  test.beforeEach(async ({ page }) => {
    seedMaryamDone(page);
    await page.route("**/iframe_api", (route) =>
      route.fulfill({ status: 200, contentType: "application/javascript", body: STUB }),
    );
  });

  for (const [name, path] of CASES) {
    test(`${name}: iframe fills the frame after play`, async ({ page }) => {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await waitHydrated(page);

      const facade = page.locator("button.aspect-video").first();
      await expect(facade).toBeVisible();

      // A click before hydration finishes is ignored; retry until the player
      // mount appears (the facade is gone once it starts).
      const frame = page.locator(".etm-video-frame").first();
      for (let attempt = 0; attempt < 4; attempt += 1) {
        if (await frame.count()) break;
        await facade.click().catch(() => undefined);
        await page.waitForTimeout(400);
      }
      await expect(frame).toBeVisible();

      const iframe = frame.locator("iframe");
      await expect(iframe).toHaveCount(1);

      const frameBox = await frame.boundingBox();
      const iframeBox = await iframe.boundingBox();
      expect(frameBox).not.toBeNull();
      expect(iframeBox).not.toBeNull();

      // Same origin and size (2px tolerance for fractional layout).
      expect(Math.abs(iframeBox!.x - frameBox!.x)).toBeLessThanOrEqual(2);
      expect(Math.abs(iframeBox!.y - frameBox!.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(iframeBox!.width - frameBox!.width)).toBeLessThanOrEqual(2);
      expect(Math.abs(iframeBox!.height - frameBox!.height)).toBeLessThanOrEqual(2);
    });
  }
});

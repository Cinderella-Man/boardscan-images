// Run with Node and Playwright Chromium. Serve the local viewer over the published assets.
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");

async function check(browser) {
  // At fractional display scales below 1 a single wheel tick used to hit the zoom limit.
  const page = await browser.newPage({
    viewport: { width: 720, height: 480 }, deviceScaleFactor: 0.8, reducedMotion: "no-preference"
  });
  const url = "https://cinderella-man.github.io/boardscan-images/3d.html";
  await page.route(url, route => route.fulfill({ path: path.join(__dirname, "../site/3d.html") }));
  await page.goto(url + "#side=front&x=26420&y=15724&w=52839");
  await page.waitForFunction(() => window.__ready);

  const view = () => page.evaluate(() => {
    const p = new URLSearchParams(window.__toHash().slice(1));
    return ["x", "y", "w"].map(k => Number(p.get(k)));
  });
  const wheel = deltaY => page.evaluate(async deltaY => {
    const canvas = document.querySelector("canvas");
    const width = () => Number(new URLSearchParams(window.__toHash().slice(1)).get("w"));
    canvas.dispatchEvent(new WheelEvent("wheel", { deltaY, clientX: 360, clientY: 240, cancelable: true }));
    const widths = [width()];
    for (let i = 0; i < 120; i++) {
      await new Promise(requestAnimationFrame);
      widths.push(width());
      if (i >= 4 && widths.at(-1) === widths.at(-3)) break;
    }
    return widths;
  }, deltaY);

  const [, , w] = await view();
  assert.equal(w, 52839);
  const inward = await wheel(-100);
  assert.ok(inward.at(-1) > w * 0.75 && inward.at(-1) < w, "one wheel tick zooms in a little");
  assert.ok(new Set(inward).size > 2, "zoom goes through intermediate views");
  const outward = await wheel(100);
  assert.ok(new Set(outward).size > 2, "zooming out is also gradual");
  assert.equal(outward.at(-1), w, "opposite ticks restore the scale");

  for (const [key, axis, sign] of [["Right", 0, 1], ["Left", 0, -1], ["Up", 1, -1], ["Down", 1, 1]]) {
    const before = await view();
    await page.keyboard.press("Arrow" + key);
    const after = await view();
    assert.ok(sign * (after[axis] - before[axis]) > 0, key + " moves the target");
    assert.equal(after[2], w);
  }
  await page.getByRole("button", { name: "Pan", exact: true }).click();
  const [x0, y0] = await view();
  await page.mouse.move(360, 240);
  await page.mouse.down();
  await page.mouse.move(420, 290);
  await page.mouse.up();
  const [px, py, pw] = await view();
  assert.ok(px < x0 && py < y0 && pw === w, "Pan drags the card without zooming");
  assert.equal(await page.locator("#readout").innerText(), "Click to measure");

  assert.equal(await page.locator("#light-mode").innerText(), "Fixed");
  for (const mode of ["Photo", "Gloss", "Fixed"]) {
    await page.locator("#light").click();
    assert.equal(await page.locator("#light-mode").innerText(), mode);
  }
}

(async () => {
  const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  try {
    await check(browser);
    console.log("3D navigation passed");
  } finally {
    await browser.close();
  }
})();

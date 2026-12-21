import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");
const repoRoot = path.resolve(siteDir, "..");

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

test("site uses cache-busted marine-m-logo.png matching the real M logo", () => {
  assert.equal(fs.existsSync(path.join(siteDir, "assets", "winmac-logo.png")), false);
  const siteLogo = sha256(path.join(siteDir, "assets", "marine-m-logo.png"));
  const brandLogo = sha256(path.join(repoRoot, "assets", "brand", "winmac-liquid-glass.png"));
  assert.equal(siteLogo, brandLogo);
});

test("all real showcase images exist and are non-trivial", () => {
  const html = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
  const js = fs.readFileSync(path.join(siteDir, "app.js"), "utf8");
  const matches = new Set([
    ...[...html.matchAll(/\.\/(assets\/showcase\/[^"']+)/g)].map((m) => m[1]),
    ...[...js.matchAll(/\.\/(assets\/showcase\/[^"']+)/g)].map((m) => m[1]),
  ]);
  assert.ok(matches.size >= 8, `Expected >= 8 showcase images, found ${matches.size}`);
  for (const rel of matches) {
    const full = path.join(siteDir, rel);
    assert.ok(fs.existsSync(full), `Missing showcase image: ${rel}`);
    assert.ok(fs.statSync(full).size > 20_000, `Showcase image unexpectedly small: ${rel}`);
  }
});

test("banner live wallpaper video exists and progress bar is removed", () => {
  const mp4 = path.join(siteDir, "assets", "showcase", "desktop-live.mp4");
  assert.ok(fs.existsSync(mp4), "Missing desktop-live.mp4");
  const size = fs.statSync(mp4).size;
  assert.ok(size > 100_000 && size < 10 * 1024 * 1024, `Unexpected video size: ${size}`);
  const html = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(siteDir, "style.css"), "utf8");
  assert.equal(html.includes("reel-progress"), false);
  assert.equal(css.includes("reel-progress"), false);
  assert.equal(html.includes("desktop-live.mp4"), true);
});

test("site files contain zero legacy logos, Ericismee, VietQR, or Azr references", () => {
  const files = ["index.html", "style.css", "app.js", "config.js", "release-manifest.json", "vercel.json"];
  const forbidden = [/ericismee/i, /vietqr/i, /862565367/, /marine macos/i, /\bazr\b/i, /winmac-logo\.png/i, /immutable/i];
  for (const name of files) {
    const content = fs.readFileSync(path.join(siteDir, name), "utf8");
    for (const re of forbidden) {
      assert.equal(re.test(content), false, `Found forbidden pattern ${re} in ${name}`);
    }
  }
});

test("Releases button is removed from landing page", () => {
  const html = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
  const js = fs.readFileSync(path.join(siteDir, "app.js"), "utf8");
  assert.equal(html.includes("dl-releases-link"), false);
  assert.equal(html.includes(">Releases<"), false);
  assert.equal(js.includes("dl-releases-link"), false);
});

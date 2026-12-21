import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");

test("release-manifest.json has valid structure and points to Marine WinMac", () => {
  const raw = fs.readFileSync(path.join(siteDir, "release-manifest.json"), "utf8");
  const data = JSON.parse(raw);
  assert.match(data.version, /^\d+\.\d+\.\d+$/);
  assert.equal(data.tag, `v${data.version}`);
  assert.equal(data.asset, "MarineWinMac-Setup-x64.exe");
  assert.match(data.url, /^https:\/\/github\.com\/twhunq\/marine-winmac\/releases\//);
  assert.ok(data.notes_vi && data.notes_en);
});

test("site files contain zero legacy Ericismee or VietQR references", () => {
  const files = ["index.html", "style.css", "app.js", "demo.js", "config.js", "release-manifest.json"];
  const forbidden = [/ericismee/i, /vietqr/i, /862565367/, /marine macos/i];
  for (const name of files) {
    const content = fs.readFileSync(path.join(siteDir, name), "utf8");
    for (const re of forbidden) {
      assert.equal(re.test(content), false, `Found forbidden pattern ${re} in ${name}`);
    }
  }
});

test("required assets referenced by index.html exist", () => {
  const html = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
  const matches = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(matches.length >= 6);
  for (const rel of matches) {
    assert.ok(fs.existsSync(path.join(siteDir, rel)), `Missing asset: ${rel}`);
  }
});

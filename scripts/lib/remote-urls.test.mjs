import assert from "node:assert/strict";
import test from "node:test";

import { findRemoteUrl } from "./remote-urls.mjs";

for (const html of [
  '<!-- Ground: "Burned Ground 01" https://polyhaven.com/a/burned_ground_01 -->\n<main></main>',
  `<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>">`,
  `<style>a { background: url(data:image/svg+xml,%3Csvg%20xmlns=http://www.w3.org/2000/svg%3E) }</style>`,
  '<script>icon.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>`;</script>',
  '<img src="assets/a.png">',
]) {
  test("ignores URLs that are never requested: " + html.slice(0, 40), () => {
    assert.equal(findRemoteUrl(html), null);
  });
}

for (const html of [
  '<img src="https://cdn.test/a.png">',
  '<!-- credit https://a.test --><img src="https://cdn.test/a.png"><!-- end -->',
  '<script>const open = "<!--"; load("https://cdn.test/a.png"); const close = "-->";</script>',
  `<img src="data:image/gif;base64,R0lGOD"><img src='https://cdn.test/a.png'>`,
  `<iframe src="data:text/html,<img src='https://cdn.test/a.png'>"></iframe>`,
]) {
  test("reports a requested URL: " + html.slice(0, 40), () => {
    assert.equal(findRemoteUrl(html), "https://cdn.test/a.png");
  });
}

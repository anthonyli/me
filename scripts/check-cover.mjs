import assert from "node:assert/strict";
import { centerPoint, cover } from "../src/lib/cover.ts";

const square = cover(1672, 941, 1, 84, 67, 50, 50);
assert.equal(square.visible, false);
assert.equal(square.left, 365.5);
assert.equal(centerPoint(84, 1672, square.w), 100);
const right = cover(1672, 941, 1, 84, 67, 100, 50);
assert.equal(right.visible, true);
assert.equal(right.px.toFixed(2), "71.57");
assert.equal(right.py, 67);
const portrait = cover(910, 1727, 16/9, 50, 80, 50, 50);
assert.equal(portrait.visible, false);
assert.equal(centerPoint(50, 910, portrait.w), 50);
for (const ratio of [1, 9/16, 4/5, 16/9, 3]) {
  const { w, h } = cover(1672, 941, ratio, 50, 50, 50, 50);
  const x = centerPoint(45, 1672, w);
  const y = centerPoint(45, 941, h);
  const projected = cover(1672, 941, ratio, 45, 45, x, y);
  assert.ok(projected.visible);
  assert.ok(Math.abs(projected.px - (w === 1672 ? 45 : 50)) < 1e-8);
  if (ratio === 16/9) {
    // Only half a pixel is available to crop. Centering would expose blank space.
    assert.equal(y, 0);
    assert.equal(projected.py.toFixed(2), "45.02");
  } else {
    assert.ok(Math.abs(projected.py - (h === 941 ? 45 : 50)) < 1e-8);
  }
}
console.log("cover ok");

import test from "node:test";
import assert from "node:assert/strict";
import { tickBoostPads } from "../src/boostPads.js";

test("collects a nearby boost pad and caps boost at 100", () => {
  const pads = [{ x: 0, z: 0, cooldown: 0 }];
  const result = tickBoostPads(pads, { x: 1, z: 0 }, 1 / 60, 80);
  assert.equal(result.boost, 100);
  assert.deepEqual(result.collected, [0]);
  assert.equal(pads[0].cooldown, 8);
});

test("does not collect a pad while it is cooling down", () => {
  const pads = [{ x: 0, z: 0, cooldown: 2 }];
  const result = tickBoostPads(pads, { x: 0, z: 0 }, 0.5, 40);
  assert.equal(result.boost, 40);
  assert.deepEqual(result.collected, []);
  assert.equal(pads[0].cooldown, 1.5);
});

test("recharges only when the car is close enough and boost is not full", () => {
  const pads = [{ x: 0, z: 0, cooldown: 0 }];
  const far = tickBoostPads(pads, { x: 10, z: 0 }, 0.1, 20);
  assert.equal(far.boost, 20);
  const full = tickBoostPads(pads, { x: 0, z: 0 }, 0.1, 100);
  assert.equal(full.boost, 100);
  assert.deepEqual(full.collected, []);
  assert.equal(pads[0].cooldown, 0);
});

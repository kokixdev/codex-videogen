import assert from "node:assert/strict";
import test from "node:test";
import { effectIsClear, outputFrame, plan, sampleFrame, stanceAt, validatePlan } from "./timeline.mjs";

test("every native source frame maps to the matching even output frame", () => {
  for (let n = 0; n < 120; n++) assert.equal(outputFrame(n), 2 * n);
  for (const n of [-1, 0.7, 120, NaN]) assert.throws(() => outputFrame(n), /outside/);
  assert.throws(() => validatePlan({ ...plan, referenceFps: 24 }), /integer native-frame ratio/);
});

test("cuts and black frames are separate exact half-open ranges", () => {
  for (const [n, id, black] of [
    [0, "entry", false], [83, "entry", false], [84, "contact", false], [147, "contact", false],
    [148, "contact", true], [149, "contact", true], [150, "release", false], [239, "release", false],
  ]) {
    const frame = sampleFrame(n);
    assert.equal(frame.shot.id, id);
    assert.equal(frame.black, black);
  }
  assert.throws(() => sampleFrame(240), /outside/);
  const broken = structuredClone(plan);
  broken.shots[1].start--;
  assert.throws(() => validatePlan(broken), /contiguous/);
});

test("shock has a local onset and settle without escaping the shot", () => {
  assert.equal(sampleFrame(123).kick, 0);
  assert.equal(sampleFrame(124).kick, plan.impacts[0].strength);
  for (let n = 124; n < 138; n++) assert.ok(Math.abs(sampleFrame(n).kick) <= 0.055);
  assert.equal(sampleFrame(138).kick, 0);
  const broken = structuredClone(plan);
  broken.cues[2].frame = 146;
  assert.throws(() => validatePlan(broken), /overlap a cut or protected black/);
});

test("accent edges never cross the portrait bounds or protected text boxes", () => {
  assert.equal(effectIsClear(0.5, 0.5, 0.08, 0.05), true);
  for (const args of [[0.5, 0.2, 0.08, 0.08], [0.5, 0.77, 0.08, 0.02],
    [0.03, 0.5, 0.06, 0.05], [0.5, 0.5, -0.06, 0.05], [NaN, 0.5, 0.06, 0.05]]) {
    assert.equal(effectIsClear(...args), false);
  }
});

test("leading foot selects a new world-space plant before the trailing foot follows", () => {
  const first = stanceAt(29);
  const mid = stanceAt(52);
  const plant = stanceAt(76);
  assert.ok(mid.feet[0].y > 0.05);
  assert.equal(mid.feet[1].x, first.feet[1].x);
  assert.ok(Math.abs(plant.feet[0].y) < 1e-8);
  assert.equal(plant.feet[0].x, stanceAt(140).feet[0].x);
  assert.ok(stanceAt(88).feet[1].y > 0.05);
  assert.deepEqual(stanceAt(76), plant);
});

test("frame seeks are independent of sampling order", () => {
  const first = sampleFrame(128);
  for (const n of [180, 16, 148, 120, 0]) sampleFrame(n);
  assert.deepEqual(sampleFrame(128), first);
});

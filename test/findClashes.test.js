const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { findClashes } = require("../src/findClashes");

describe("findClashes", () => {
  it("1. returns an empty list when there are no sessions", () => {
    assert.deepEqual(findClashes([]), []);
  });

  it("2. returns exactly one pair for two overlapping sessions in the same room", () => {
    const s1 = { id: "A", day: "Mon", room: "R101", start: 540, end: 660 }; // 09:00-11:00
    const s2 = { id: "B", day: "Mon", room: "R101", start: 600, end: 720 }; // 10:00-12:00
    const input = [s1, s2];

    const result = findClashes(input);

    assert.equal(result.length, 1);
    assert.deepEqual(result, [[s1, s2]]);
    assert.deepEqual(input, [s1, s2]);
  });

  it("3. returns no pair for back-to-back sessions (09:00-10:00 and 10:00-11:00)", () => {
    const s1 = { id: "A", day: "Mon", room: "R101", start: 540, end: 600 }; // 09:00-10:00
    const s2 = { id: "B", day: "Mon", room: "R101", start: 600, end: 660 }; // 10:00-11:00
    const input = [s1, s2];

    const result = findClashes(input);

    assert.deepEqual(result, []);
    assert.deepEqual(input, [s1, s2]);
  });

  it("4. reports each clashing pair only once (A-B, not also B-A)", () => {
    const s1 = { id: "A", day: "Mon", room: "R101", start: 540, end: 630 }; // 09:00-10:30
    const s2 = { id: "B", day: "Mon", room: "R101", start: 600, end: 690 }; // 10:00-11:30
    const s3 = { id: "C", day: "Mon", room: "R101", start: 615, end: 660 }; // 10:15-11:00
    const input = [s1, s2, s3];

    const result = findClashes(input);

    assert.deepEqual(result, [
      [s1, s2],
      [s1, s3],
      [s2, s3],
    ]);
    assert.deepEqual(input, [s1, s2, s3]);
  });
});

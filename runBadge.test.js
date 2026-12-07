const test = require("node:test");
const assert = require("node:assert/strict");
const { runBadge } = require("./runBadge");

test("runBadge returns passed for zero", () => {
  assert.equal(runBadge(0), "passed");
});

test("runBadge returns failed for positive safe integer exit codes", () => {
  assert.equal(runBadge(1), "failed");
  assert.equal(runBadge(42), "failed");
  assert.equal(runBadge(Number.MAX_SAFE_INTEGER), "failed");
});

test("runBadge rejects negative exit codes", () => {
  assert.throws(() => runBadge(-1), RangeError);
});

test("runBadge rejects noninteger exit codes", () => {
  assert.throws(() => runBadge(1.5), RangeError);
});

test("runBadge rejects unsafe integer exit codes", () => {
  assert.throws(() => runBadge(Number.MAX_SAFE_INTEGER + 1), RangeError);
});

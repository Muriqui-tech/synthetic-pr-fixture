import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBatchName } from "../src/formatBatchName.mjs";

test("formats a normal label with the batch prefix", () => {
  assert.equal(formatBatchName("Alpha"), "batch:alpha");
});

test("trims and lowercases padded mixed-case input", () => {
  assert.equal(formatBatchName("  MiXeD Case  "), "batch:mixed case");
});

test("throws on blank input", () => {
  assert.throws(() => formatBatchName(""), Error);
  assert.throws(() => formatBatchName("   "), Error);
});

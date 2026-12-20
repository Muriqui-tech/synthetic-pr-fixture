import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("README identifies the fixture as synthetic", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  const lines = readme.split(/\r?\n/);
  assert.equal(lines[1].trim(), "Synthetic test fixtures only.");
});

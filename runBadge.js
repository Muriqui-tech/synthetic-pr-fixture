function runBadge(exitCode) {
  if (!Number.isSafeInteger(exitCode) || exitCode < 0) {
    throw new RangeError("exitCode must be a nonnegative safe integer");
  }

  return exitCode === 0 ? "passed" : "failed";
}

module.exports = { runBadge };

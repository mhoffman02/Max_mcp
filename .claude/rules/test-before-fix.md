# Reproduce Before You Fix: Red Test First

- Applies to every behavior change, features included: write the test, run it and see it fail for the stated
  reason, then implement and see it pass. Name the red run in the commit body as `Red-run: <test> <failure line>`;
  a `fix` also carries `Escaped-because:` (why no check caught it) and `Guard-added:` (the check that now does).
  The commit-msg hook (`tools/check-commit-msg.js`) blocks fix/feat/perf commits touching code without them.
  No red run seen: do not commit.
- MUST confirm the failure reason matches your diagnosis. A test that fails for the wrong reason doesn't count.
- Then fix, confirm that test goes green, then run the full suite.
- A failure that is genuinely impractical to express as a unit test (live-only, browser-only): fall back to a smoke
  or live check, and say explicitly that this substitution was made.
- A unit test cannot see what a host runtime serves. If the project has a live deploy gate, the change is not done
  until the gate passes; a gate that cannot run blocks the deploy, it is not skipped.

**Why:** without a red test first, "fixed" can mean "stopped erroring on the one input I tried by hand".

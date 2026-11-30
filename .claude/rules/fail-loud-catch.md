# Fail Loud: Every Catch Rethrows or Logs Its Stack

- MUST NOT write a bare `catch {}`. Always bind the error: `catch (err)`.
- Every catch MUST either rethrow (`throw` directly in the catch body) or `console.error` a context string plus
  `err.stack` (directly in the catch body; a log inside a nested callback does not count).
- `console.warn` is not enough inside a catch. Use `console.error`.
- The context string says what failed and what fallback happens next.
- End users see `err.message` (or a friendly message) only. Never put the stack in UI text.
- A catch must never fail OPEN: do not assume success, ownership or authorization when the check itself threw.
  Fail closed and tell the user.
- TDD: a bug fix starts with a red test (see test-before-fix); see also no-silent-failures.

Enforced by `tools/check-catch-logging.js` (solid-code skill, step 3), run inside `npm run lint` and the pre-commit hook.

**Why:** silent catches hide real bugs (wrong user, wrong owner bound) that no test saw.

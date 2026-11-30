# No Silent Failures: Fail Loud

- When code detects something wrong (a rejected write, an unexpected value, a violated assumption): MUST surface
  it. Throw, or return an explicit error object the caller must check.
- MUST NOT swallow it and continue as if nothing happened.
- No server runtime to absorb it? Throw with context rather than returning a sentinel a caller might not check:
  `throw new Error(`update failed (${res.status} ${res.statusText}): ${id}`)`.
- Warn-and-continue is acceptable only when the correction is unambiguous and the warning is impossible to miss.
  When in doubt, throw.

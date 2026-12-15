---
'@tanstack/pacer': patch
---

fix(pacer): `AsyncRetryer` with `throwOnError: 'last'` now throws the last error when `maxAttempts` drops during a run, instead of resolving `undefined`

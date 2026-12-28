---
'@tanstack/pacer-lite': patch
---

Fix skipped calls in `liteThrottle` when only `leading` or only `trailing` is `false`, and in `liteDebounce` when only `leading` is `false`. With leading off and trailing on, `liteThrottle` now schedules the first call after the full wait.

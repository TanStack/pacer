---
'@tanstack/pacer': patch
---

Fix `getMsUntilNextWindow` on `RateLimiter` and `AsyncRateLimiter` returning zero or negative values when expired executions are still held in state, and wait for enough executions to expire when the in-window count is over the limit.

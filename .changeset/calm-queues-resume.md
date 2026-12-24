---
'@tanstack/pacer': patch
---

Fix `AsyncQueuer` stalling when `getItemsFrom` is `'back'` by tracking the item that is actually executed as active.

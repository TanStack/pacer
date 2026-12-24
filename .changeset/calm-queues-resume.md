---
'@tanstack/pacer': patch
---

Fix `AsyncQueuer` stalling when `getItemsFrom` is `'back'` or when a store subscriber adds items, by dequeuing an item and marking it as active in a single state update.

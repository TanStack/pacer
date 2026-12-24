---
'@tanstack/pacer': patch
---

Fix `AsyncQueuer` stalling because an active slot was never released: when `getItemsFrom` is `'back'`, when a store subscriber adds items, when `onItemsChange` throws, or when an item is `NaN`.

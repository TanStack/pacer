---
'@tanstack/react-pacer': minor
'@tanstack/preact-pacer': minor
'@tanstack/solid-pacer': minor
'@tanstack/vue-pacer': minor
'@tanstack/svelte-pacer': minor
'@tanstack/angular-pacer': minor
'@tanstack/lit-pacer': minor
'@tanstack/alpine-pacer': minor
'@tanstack/ember-pacer': minor
'@tanstack/octane-pacer': minor
---

Remove `wait` from the provider default option types for debouncers and throttlers (`debouncer`, `throttler`, `asyncDebouncer`, and `asyncThrottler`). Each of these utilities already requires `wait` in its own options, so a provider default for `wait` was always overridden in type-checked code. Pass `wait` when creating each utility instead.

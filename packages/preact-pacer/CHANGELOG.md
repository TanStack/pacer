# @tanstack/preact-pacer

## 0.25.0

### Minor Changes

- [#320](https://github.com/TanStack/pacer/pull/320) [`6bc3aef`](https://github.com/TanStack/pacer/commit/6bc3aef7e045f863860e5173f495cb103a599da3) - Remove `wait` from debouncer and throttler provider default options. Pass `wait` to each utility instead.

### Patch Changes

- Updated dependencies [[`9368fd1`](https://github.com/TanStack/pacer/commit/9368fd1dca6ee56ff10c60df45d073c03e85e939)]:
  - @tanstack/pacer@0.23.2

## 0.24.2

### Patch Changes

- [#286](https://github.com/TanStack/pacer/pull/286) [`e8f82a3`](https://github.com/TanStack/pacer/commit/e8f82a3cb537c01a8e596caaed5e6c3636bc9ab3) - Require `@tanstack/preact-store` `^0.13.5`, the first version whose `preact` peer range allows Preact 11.

## 0.24.1

### Patch Changes

- [#273](https://github.com/TanStack/pacer/pull/273) [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5) - Add Vue, Svelte, Lit, Alpine, Ember, and Octane adapters with reactive options, selected state, child subscriptions, lifecycle cleanup, state and value helpers, and framework guides and examples. Add Vue, Svelte, and Angular devtools integrations and a framework-independent Pacer plugin for the TanStack Devtools host. Update compatible dependencies while retaining TypeScript 6 and the workspace minimum release age.

  Lit defaults inherit through the component subtree, including shadow roots, and update descendant utilities when provider options change.

  Vue, Svelte, Lit, and Alpine selectors also refresh when their reactive inputs change without a utility store update.

  Ember queues process initial items after rendering so their callbacks can update tracked state safely.

  Keep callback-only hooks in React, Preact, and Octane. Vue, Svelte, Lit, Alpine, Ember, and Angular use the lifecycle-owned utility methods directly: `maybeExecute` for debouncing, throttling, and rate limiting, and `addItem` for batching. Angular users should replace `inject*Callback(...)` with the corresponding instance factory and call its method from event handlers. Avoid reading methods during field initialization when options depend on required inputs.

- Updated dependencies [[`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5), [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5)]:
  - @tanstack/pacer@0.23.1

## 0.24.0

### Minor Changes

- [#267](https://github.com/TanStack/pacer/pull/267) [`d01174b`](https://github.com/TanStack/pacer/commit/d01174ba33e0f3dfa5f0b9a46862b2041b33753d) - Target ES2022 and Node.js 20 with ESM-only packages and declarations. Stop publishing CommonJS, source files, and source maps while preserving existing subpath and browser/server exports. Update runtime dependencies, including the Preact Store selector-cache fix.

### Patch Changes

- Updated dependencies [[`d01174b`](https://github.com/TanStack/pacer/commit/d01174ba33e0f3dfa5f0b9a46862b2041b33753d), [`583e179`](https://github.com/TanStack/pacer/commit/583e179ab6b085713b59adaf7ea3a65062e20902)]:
  - @tanstack/pacer@0.23.0

## 0.23.0

### Minor Changes

- Update package dependencies and migrate the devtools theme integration to the latest API. ([#245](https://github.com/TanStack/pacer/pull/245))

### Patch Changes

- fix: async utility return types no longer double-wrap promises. `maybeExecute`, `flush`, `lastResult` state, and `onSuccess` callbacks on AsyncDebouncer, AsyncThrottler, and AsyncRateLimiter (and the `asyncDebounce`/`asyncThrottle`/`asyncRateLimit` helpers) now use `Awaited<ReturnType<TFn>>` instead of `ReturnType<TFn>`. The `useAsyncDebouncedCallback`, `useAsyncThrottledCallback`, and `useAsyncRateLimitedCallback` hooks in react-pacer and preact-pacer now return `Promise<Awaited<ReturnType<TFn>> | undefined>`, matching the angular adapter and the actual runtime behavior (fixes [#156](https://github.com/TanStack/pacer/issues/156)) ([#246](https://github.com/TanStack/pacer/pull/246))

- Updated dependencies [[`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f), [`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f), [`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f), [`bd96217`](https://github.com/TanStack/pacer/commit/bd9621752367c1446430af9146b72e04ed991798), [`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f)]:
  - @tanstack/pacer@0.22.0

## 0.22.1

### Patch Changes

- Allow standalone devtools panels to render without required TanStack Devtools props. ([#216](https://github.com/TanStack/pacer/pull/216))

- Updated dependencies [[`47d02e2`](https://github.com/TanStack/pacer/commit/47d02e20e8470abacc86a8a06926ec7bc1c81a7a)]:
  - @tanstack/pacer@0.21.1

## 0.22.0

### Minor Changes

- feat: upgrade to tanstack store with useSelector hook ([`c9f6385`](https://github.com/TanStack/pacer/commit/c9f63850f816bfc95eca74699b0fff45bca02867))

### Patch Changes

- Updated dependencies [[`c9f6385`](https://github.com/TanStack/pacer/commit/c9f63850f816bfc95eca74699b0fff45bca02867)]:
  - @tanstack/pacer@0.21.0

## 0.21.1

### Patch Changes

- chore: bump tanstack store versions for better tree-shaking ([`4e74cb4`](https://github.com/TanStack/pacer/commit/4e74cb42bf803bbc11932285d4508964c45f3283))

- Updated dependencies [[`4e74cb4`](https://github.com/TanStack/pacer/commit/4e74cb42bf803bbc11932285d4508964c45f3283)]:
  - @tanstack/pacer@0.20.1

## 0.21.0

### Minor Changes

- feat: TanStack Store Upgrade to alien signals ([#178](https://github.com/TanStack/pacer/pull/178))

### Patch Changes

- Updated dependencies [[`225381e`](https://github.com/TanStack/pacer/commit/225381e40d848b0bf35a690bb9d5009255fb4c9d)]:
  - @tanstack/pacer@0.20.0

## 0.20.0

### Minor Changes

- feat: Add optional `onUnmount` callback to Debouncer, Throttler, Batcher, Queuer and async variants for custom cleanup. ([#158](https://github.com/TanStack/pacer/pull/158))

### Patch Changes

- Updated dependencies [[`54d2c21`](https://github.com/TanStack/pacer/commit/54d2c21ca241d9d92ef3c2322bbd12fa905f6e4c)]:
  - @tanstack/pacer@0.19.0

## 0.19.4

### Patch Changes

- Updated dependencies [[`66fffde`](https://github.com/TanStack/pacer/commit/66fffdeedfd7254c4ad193c3e3b7053b5c35a276)]:
  - @tanstack/pacer@0.18.0

## 0.19.3

### Patch Changes

- Updated dependencies [[`2bb7e70`](https://github.com/TanStack/pacer/commit/2bb7e7096715fbaf4584fe392810dc0fec72f844)]:
  - @tanstack/pacer@0.17.3

## 0.19.2

### Patch Changes

- Fixed getAbortSignal binding on all utils ([#132](https://github.com/TanStack/pacer/pull/132))
  Fixed lastResult overwrite bug in AsyncQueuer
  Updated TanStack Devtools versions
- Updated dependencies [[`98e606f`](https://github.com/TanStack/pacer/commit/98e606f0b628c1c52b8bf794e9a6fd1ac2d56b73)]:
  - @tanstack/pacer@0.17.2

## 0.19.1

### Patch Changes

- devtools and event-client version bumps ([`17b9704`](https://github.com/TanStack/pacer/commit/17b9704d8b04890665975c09587f035911a2a5cc))

- Updated dependencies [[`17b9704`](https://github.com/TanStack/pacer/commit/17b9704d8b04890665975c09587f035911a2a5cc)]:
  - @tanstack/pacer@0.17.1

## 0.19.0

### Minor Changes

- add Subscribe API to all util hooks ([#121](https://github.com/TanStack/pacer/pull/121))

## 0.18.0

### Minor Changes

- feat: add preact adapter\ ([#112](https://github.com/TanStack/pacer/pull/112))

### Patch Changes

- Updated dependencies [[`2906cd3`](https://github.com/TanStack/pacer/commit/2906cd3ca1a4bc54460cf8558dbff2d8f4089f6c)]:
  - @tanstack/pacer@0.17.0

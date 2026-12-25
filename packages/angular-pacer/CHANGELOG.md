# @tanstack/angular-pacer

## 0.28.0

### Minor Changes

- [#320](https://github.com/TanStack/pacer/pull/320) [`6bc3aef`](https://github.com/TanStack/pacer/commit/6bc3aef7e045f863860e5173f495cb103a599da3) - Remove `wait` from debouncer and throttler provider default options. Pass `wait` to each utility instead.

### Patch Changes

- Updated dependencies [[`9368fd1`](https://github.com/TanStack/pacer/commit/9368fd1dca6ee56ff10c60df45d073c03e85e939)]:
  - @tanstack/pacer@0.23.2

## 0.27.0

### Minor Changes

- [#283](https://github.com/TanStack/pacer/pull/283) [`fb8a9cb`](https://github.com/TanStack/pacer/commit/fb8a9cbdc7ce03d21c76b7440dd2501b0655a1a7) - Rebuild Angular utility adapters with lazy construction, readonly selected
  state, explicit methods, reactive options, and owner-bound instance cleanup. Replace the
  Angular Store dependency with core Store integration and cover the adapters with
  per-utility Angular behavior tests.

  Support Angular 20 and up, including all Angular LTS versions, using stable public
  signal, effect, and pending-task APIs.

  Expose editable helpers as Angular writable signals with paced `set` and `update`
  methods and a live `asReadonly()` view. Function-valued replacements remain data,
  while updater callbacks run against the committed value when processed.

  Dispose lazily created instances on owner destruction even when work starts
  before the first effect runs, without creating unused instances during cleanup.

  Keep callable signal values type-safe by allowing raw utility writes only as
  updaters returning those values; `set` continues to accept function-valued data.

  Avoid processing an unchanged initial source value in debounced, throttled, and rate-limited reflected helpers, preserving stability and capacity for real changes.

  Keep core scheduling outside NgZone while running the provided processing function inside NgZone, so plain component field updates render in zone-based applications.

  Allow `providePacerOptions` to accept a defaults factory evaluated in its injection context.

  Rename reflected helpers from `*Computed` to `*Value`, align Queuer Items source filenames with their APIs, and update examples and guides.

  Name the public utility in development errors for calls outside an injection
  context, with assertions guarded by `ngDevMode` for production removal.

## 0.26.0

### Minor Changes

- [#273](https://github.com/TanStack/pacer/pull/273) [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5) - Accept getter-based option objects and options factories across Angular and Solid utilities and helpers. Update the existing utility when options change, preserve pending work, and use current provider defaults and cleanup callbacks. Defer Angular reactive options until required inputs are available.

- [#273](https://github.com/TanStack/pacer/pull/273) [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5) - Add Vue, Svelte, Lit, Alpine, Ember, and Octane adapters with reactive options, selected state, child subscriptions, lifecycle cleanup, state and value helpers, and framework guides and examples. Add Vue, Svelte, and Angular devtools integrations and a framework-independent Pacer plugin for the TanStack Devtools host. Update compatible dependencies while retaining TypeScript 6 and the workspace minimum release age.

  Lit defaults inherit through the component subtree, including shadow roots, and update descendant utilities when provider options change.

  Vue, Svelte, Lit, and Alpine selectors also refresh when their reactive inputs change without a utility store update.

  Ember queues process initial items after rendering so their callbacks can update tracked state safely.

  Keep callback-only hooks in React, Preact, and Octane. Vue, Svelte, Lit, Alpine, Ember, and Angular use the lifecycle-owned utility methods directly: `maybeExecute` for debouncing, throttling, and rate limiting, and `addItem` for batching. Angular users should replace `inject*Callback(...)` with the corresponding instance factory and call its method from event handlers. Avoid reading methods during field initialization when options depend on required inputs.

- [#273](https://github.com/TanStack/pacer/pull/273) [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5) - Return the processed scalar from `injectQueuedValue` and defer source reads until Angular inputs are available. Support primitive initial values and explicit options for object or function initial values. Replace uses of the previous `queued()` pending-items array with `queued.queuer.state().items` or `injectQueuedSignal`.

### Patch Changes

- Updated dependencies [[`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5), [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5)]:
  - @tanstack/pacer@0.23.1

## 0.25.0

### Minor Changes

- [#267](https://github.com/TanStack/pacer/pull/267) [`d01174b`](https://github.com/TanStack/pacer/commit/d01174ba33e0f3dfa5f0b9a46862b2041b33753d) - Target ES2022 and Node.js 20 with ESM-only packages and declarations. Stop publishing CommonJS, source files, and source maps while preserving existing subpath and browser/server exports. Update runtime dependencies, including the Preact Store selector-cache fix.

### Patch Changes

- Updated dependencies [[`d01174b`](https://github.com/TanStack/pacer/commit/d01174ba33e0f3dfa5f0b9a46862b2041b33753d), [`583e179`](https://github.com/TanStack/pacer/commit/583e179ab6b085713b59adaf7ea3a65062e20902)]:
  - @tanstack/pacer@0.23.0

## 0.24.0

### Minor Changes

- Update package dependencies and migrate the devtools theme integration to the latest API. ([#245](https://github.com/TanStack/pacer/pull/245))

### Patch Changes

- Updated dependencies [[`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f), [`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f), [`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f), [`bd96217`](https://github.com/TanStack/pacer/commit/bd9621752367c1446430af9146b72e04ed991798), [`dc47121`](https://github.com/TanStack/pacer/commit/dc47121ffbeb2353e43cd0fe350ef4916aa75b9f)]:
  - @tanstack/pacer@0.22.0

## 0.23.1

### Patch Changes

- Allow standalone devtools panels to render without required TanStack Devtools props. ([#216](https://github.com/TanStack/pacer/pull/216))

- Updated dependencies [[`47d02e2`](https://github.com/TanStack/pacer/commit/47d02e20e8470abacc86a8a06926ec7bc1c81a7a)]:
  - @tanstack/pacer@0.21.1

## 0.23.0

### Minor Changes

- feat: upgrade to tanstack store with useSelector hook ([`c9f6385`](https://github.com/TanStack/pacer/commit/c9f63850f816bfc95eca74699b0fff45bca02867))

### Patch Changes

- Updated dependencies [[`c9f6385`](https://github.com/TanStack/pacer/commit/c9f63850f816bfc95eca74699b0fff45bca02867)]:
  - @tanstack/pacer@0.21.0

## 0.22.1

### Patch Changes

- chore: bump tanstack store versions for better tree-shaking ([`4e74cb4`](https://github.com/TanStack/pacer/commit/4e74cb42bf803bbc11932285d4508964c45f3283))

- Updated dependencies [[`4e74cb4`](https://github.com/TanStack/pacer/commit/4e74cb42bf803bbc11932285d4508964c45f3283)]:
  - @tanstack/pacer@0.20.1

## 0.22.0

### Minor Changes

- feat: TanStack Store Upgrade to alien signals ([#178](https://github.com/TanStack/pacer/pull/178))

### Patch Changes

- Updated dependencies [[`225381e`](https://github.com/TanStack/pacer/commit/225381e40d848b0bf35a690bb9d5009255fb4c9d)]:
  - @tanstack/pacer@0.20.0

## 0.21.0

### Minor Changes

- feat: Add optional `onUnmount` callback to Debouncer, Throttler, Batcher, Queuer and async variants for custom cleanup. ([#158](https://github.com/TanStack/pacer/pull/158))

### Patch Changes

- Updated dependencies [[`54d2c21`](https://github.com/TanStack/pacer/commit/54d2c21ca241d9d92ef3c2322bbd12fa905f6e4c)]:
  - @tanstack/pacer@0.19.0

## 0.20.0

### Minor Changes

- feat: angular-pacer adapter ([#129](https://github.com/TanStack/pacer/pull/129))

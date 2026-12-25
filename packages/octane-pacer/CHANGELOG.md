# @tanstack/octane-pacer

## 0.4.0

### Minor Changes

- [#320](https://github.com/TanStack/pacer/pull/320) [`6bc3aef`](https://github.com/TanStack/pacer/commit/6bc3aef7e045f863860e5173f495cb103a599da3) - Remove `wait` from debouncer and throttler provider default options. Pass `wait` to each utility instead.

### Patch Changes

- Updated dependencies [[`9368fd1`](https://github.com/TanStack/pacer/commit/9368fd1dca6ee56ff10c60df45d073c03e85e939)]:
  - @tanstack/pacer@0.23.2

## 0.3.0

### Minor Changes

- [#284](https://github.com/TanStack/pacer/pull/284) [`d9f04ff`](https://github.com/TanStack/pacer/commit/d9f04ff53c3ba866345a934f0f697532d509f683) - Require octane `>=0.12.0` and depend on `@tanstack/octane-store` `^0.13.0`. `PacerProvider` now renders the context itself as the provider, since octane removed `Context.Provider`.

## 0.2.0

### Minor Changes

- [#273](https://github.com/TanStack/pacer/pull/273) [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5) - Add Vue, Svelte, Lit, Alpine, Ember, and Octane adapters with reactive options, selected state, child subscriptions, lifecycle cleanup, state and value helpers, and framework guides and examples. Add Vue, Svelte, and Angular devtools integrations and a framework-independent Pacer plugin for the TanStack Devtools host. Update compatible dependencies while retaining TypeScript 6 and the workspace minimum release age.

  Lit defaults inherit through the component subtree, including shadow roots, and update descendant utilities when provider options change.

  Vue, Svelte, Lit, and Alpine selectors also refresh when their reactive inputs change without a utility store update.

  Ember queues process initial items after rendering so their callbacks can update tracked state safely.

  Keep callback-only hooks in React, Preact, and Octane. Vue, Svelte, Lit, Alpine, Ember, and Angular use the lifecycle-owned utility methods directly: `maybeExecute` for debouncing, throttling, and rate limiting, and `addItem` for batching. Angular users should replace `inject*Callback(...)` with the corresponding instance factory and call its method from event handlers. Avoid reading methods during field initialization when options depend on required inputs.

### Patch Changes

- Updated dependencies [[`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5), [`9106856`](https://github.com/TanStack/pacer/commit/91068562cfd0c3107c9eed7496f0764c65921aa5)]:
  - @tanstack/pacer@0.23.1

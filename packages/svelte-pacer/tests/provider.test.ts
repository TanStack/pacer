import { flushSync, mount, unmount } from 'svelte'
import { expect, it } from 'vitest'
import { createDebouncer } from '../src'
import ProviderHost from './ProviderHost.svelte'
import { source } from './source.svelte'
import type { PacerProviderOptions, SvelteDebouncer } from '../src'

it('tracks provider defaults and preserves local overrides', async () => {
  const enabled = source(false)
  let inherited!: SvelteDebouncer<() => void>
  let local!: SvelteDebouncer<() => void>
  const target = document.createElement('div')
  document.body.append(target)
  const component = mount(ProviderHost, {
    target,
    props: {
      defaults: () => ({ debouncer: { enabled: enabled.get() } }),
      setup: () => {
        inherited = createDebouncer(() => {}, { wait: 100 })
        local = createDebouncer(() => {}, { wait: 100, enabled: false })
      },
    },
  })
  flushSync()
  const original = inherited
  expect(inherited.options.enabled).toBe(false)
  enabled.set(true)
  flushSync()
  expect(inherited).toBe(original)
  expect(inherited.options.enabled).toBe(true)
  expect(local.options.enabled).toBe(false)
  await unmount(component)
  target.remove()
})

it('keeps wait out of debouncer and throttler provider defaults', () => {
  const defaults: PacerProviderOptions = {
    // @ts-expect-error pass `wait` when creating each utility
    asyncDebouncer: { wait: 100 },
    // @ts-expect-error pass `wait` when creating each utility
    asyncThrottler: { wait: 100 },
    // @ts-expect-error pass `wait` when creating each utility
    debouncer: { wait: 100 },
    // @ts-expect-error pass `wait` when creating each utility
    throttler: { wait: 100 },
    batcher: { wait: 100 },
    queuer: { wait: 100 },
  }
  expect(defaults.queuer?.wait).toBe(100)
})

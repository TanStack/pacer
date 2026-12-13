import { createRoot, drainPassiveEffects, flushSync } from 'octane'
import { expect, it } from 'vitest'
import { Fixture, capture } from './Provider.tsrx'
import type { PacerProviderOptions } from '../src'

it('applies changing provider defaults without replacing instances or local overrides', () => {
  const target = document.createElement('div')
  document.body.append(target)
  const root = createRoot(target)
  try {
    flushSync(() => root.render(Fixture))
    drainPassiveEffects()
    const original = capture.utility
    expect(original!.options.enabled).toBe(false)
    flushSync(() => target.querySelector('button')!.click())
    drainPassiveEffects()
    expect(capture.utility).toBe(original)
    expect(original!.options.enabled).toBe(true)
    expect(capture.local!.options.enabled).toBe(false)
  } finally {
    root.unmount()
    target.remove()
  }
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

import { expect, it } from 'vitest'
import type { PacerProviderOptions } from '../src'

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

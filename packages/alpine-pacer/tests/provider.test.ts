import { expect, it, vi } from 'vitest'
import { createPacerScope } from '../src'
import { flush, source } from './setup'
import type { PacerProviderOptions } from '../src'

it('updates scope defaults, preserves local options, and destroys only once', async () => {
  vi.useFakeTimers()
  const wait = source(false),
    cleanup = vi.fn()
  const scope = createPacerScope(() => ({ debouncer: { enabled: wait.get() } }))
  const inherited = scope.createDebouncer(() => {}, {
    wait: 100,
    onUnmount: cleanup,
  })
  const local = scope.createDebouncer(() => {}, { wait: 25, enabled: false })
  expect(inherited.options.enabled).toBe(false)
  wait.set(true)
  await flush()
  expect(inherited.options.enabled).toBe(true)
  expect(local.options.enabled).toBe(false)
  scope.destroy()
  scope.destroy()
  expect(cleanup).toHaveBeenCalledTimes(1)
  expect(() => scope.createDebouncer(() => {}, { wait: 100 })).toThrow(
    'destroyed',
  )
  vi.useRealTimers()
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

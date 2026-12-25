import { createRoot, flushSync } from 'octane'
import { drainPassiveEffects } from 'octane/internal/client'
import { afterEach, expect, it } from 'vitest'
import { Fixture, capture } from './AsyncDebouncer.tsrx'

let dispose = () => {}
afterEach(() => {
  dispose()
  capture.cleanups = []
})
it('isolates repeated compiled hooks and commits options without replacing instances', () => {
  const target = document.createElement('div')
  document.body.append(target)
  const root = createRoot(target)
  dispose = () => {
    root.unmount()
    target.remove()
  }
  flushSync(() => root.render(Fixture))
  drainPassiveEffects()
  const utility = capture.utility!,
    other = capture.other!
  expect(utility).not.toBe(other)
  const store = utility.store
  flushSync(() => target.querySelector('button')!.click())
  drainPassiveEffects()
  expect(capture.utility).toBe(utility)
  expect(utility.store).toBe(store)
  expect(utility.options).toMatchObject({ wait: 200 })
  flushSync(() =>
    utility.store.setState((state) => ({ ...state, settleCount: 4 })),
  )
  expect(target.querySelector('output')!.textContent).toBe('4')
  root.unmount()
  expect(capture.cleanups).toEqual([200])
})

it('aborts active work on component unmount', async () => {
  const target = document.createElement('div')
  document.body.append(target)
  const root = createRoot(target)
  dispose = () => {
    root.unmount()
    target.remove()
  }
  flushSync(() => root.render(Fixture))
  drainPassiveEffects()
  const utility = capture.other!
  let resolve!: () => void
  const pending = new Promise<void>((done) => {
    resolve = done
  })
  utility.fn = () => pending
  utility.setOptions({ wait: 0, leading: true })
  let aborted = false
  utility.setOptions({
    asyncRetryerOptions: {
      onAbort: () => {
        aborted = true
      },
    },
  })
  const execution = utility.maybeExecute()

  expect(aborted).toBe(false)
  root.unmount()
  expect(aborted).toBe(true)
  resolve()
  await execution
})

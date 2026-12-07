import { expect, test } from '../../../../../tests/e2e/helpers/fixtures'

const usersUrl = 'https://jsonplaceholder.typicode.com/users?*'
const users = [
  { id: 5, name: 'Casey' },
  { id: 1, name: 'Avery' },
  { id: 3, name: 'Blake' },
]

test('renders the user queries', async ({ page, exampleUrl }) => {
  await page.route(usersUrl, (route) => route.fulfill({ json: users }))
  await page.goto(exampleUrl)

  await expect(
    page.getByRole('heading', { name: 'React Query Request Batching' }),
  ).toBeVisible()
  await expect(page.getByRole('listitem')).toHaveCount(3)
})

test('fetches distinct user keys together and matches each result by ID', async ({
  page,
  exampleUrl,
}) => {
  const batches: Array<Array<string>> = []
  await page.route(usersUrl, (route) => {
    batches.push(
      new URL(route.request().url()).searchParams.getAll('id').sort(),
    )
    return route.fulfill({ json: users })
  })
  await page.goto(exampleUrl)

  for (const { id, name } of users) {
    const card = page.getByRole('listitem').filter({
      has: page.getByRole('heading', { name: `User ${id}`, exact: true }),
    })
    await expect(card.getByText(name, { exact: true })).toBeVisible()
  }
  expect(batches).toEqual([['1', '3', '5']])

  const response = page.waitForResponse(usersUrl)
  await page.getByRole('button', { name: 'Refetch users' }).click()
  await response
  expect(batches).toEqual([
    ['1', '3', '5'],
    ['1', '3', '5'],
  ])
})

test('rejects only the missing user when the batch succeeds', async ({
  page,
  exampleUrl,
}) => {
  await page.route(usersUrl, (route) =>
    route.fulfill({ json: users.filter(({ id }) => id !== 3) }),
  )
  await page.goto(exampleUrl)

  await expect(page.getByRole('alert')).toHaveText('User 3 was not found')
  await expect(page.getByText('Avery', { exact: true })).toBeVisible()
  await expect(page.getByText('Casey', { exact: true })).toBeVisible()
})

test('rejects each query when the shared request fails', async ({
  page,
  exampleUrl,
}) => {
  await page.route(usersUrl, (route) => route.fulfill({ status: 503 }))
  await page.goto(exampleUrl)

  await expect(page.getByRole('alert')).toHaveText(
    Array<string>(3).fill('Could not fetch users (HTTP 503)'),
  )
})

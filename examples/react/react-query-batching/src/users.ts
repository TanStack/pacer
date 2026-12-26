import { AsyncBatcher } from '@tanstack/react-pacer'
import { queryOptions } from '@tanstack/react-query'

interface User {
  id: number
  name: string
}

interface UserRequest {
  id: number
  resolve: (user: User) => void
  reject: (error: Error) => void
}

async function fetchUsers(ids: Array<number>): Promise<Array<User>> {
  const url = new URL('https://jsonplaceholder.typicode.com/users')
  for (const id of ids) {
    url.searchParams.append('id', String(id))
  }

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Could not fetch users (HTTP ${response.status})`)
  }
  return response.json()
}

// Share a batcher across all the user query functions.
const userBatcher = new AsyncBatcher<UserRequest>(
  async (requests) => {
    const ids = [...new Set(requests.map(({ id }) => id))]
    const users = await fetchUsers(ids)
    const usersById = new Map(users.map((user) => [user.id, user]))

    for (const { id, resolve, reject } of requests) {
      const user = usersById.get(id)
      if (user) {
        resolve(user)
      } else {
        reject(new Error(`User ${id} was not found`))
      }
    }
  },
  {
    wait: 50,
    maxSize: 10,
    onError: (error, requests) => {
      for (const { reject } of requests) {
        reject(error)
      }
    },
  },
)

function fetchUser(id: number): Promise<User> {
  // Each query waits for its own result, including when the timer fires the batch.
  return new Promise((resolve, reject) => {
    void userBatcher.addItem({ id, resolve, reject }).catch(reject)
  })
}

export function userOptions(id: number) {
  return queryOptions({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
  })
}

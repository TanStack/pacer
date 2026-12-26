import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { userOptions } from './users'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, staleTime: 60_000 },
  },
})

function UserCard({ id }: { id: number }) {
  const { data, error, isPending } = useQuery(userOptions(id))

  return (
    <li>
      <h2>User {id}</h2>
      {isPending ? (
        <p>Loading…</p>
      ) : error ? (
        <p role="alert">{error.message}</p>
      ) : (
        <p>{data?.name}</p>
      )}
    </li>
  )
}

function App() {
  return (
    <main>
      <h1>React Query Request Batching</h1>
      <p>
        Three user queries share one HTTP request. Open Query Devtools to see
        each user cached under its own query key.
      </p>
      <button
        type="button"
        onClick={() =>
          void queryClient.invalidateQueries({ queryKey: ['user'] })
        }
      >
        Refetch users
      </button>
      <ul>
        {[1, 3, 5].map((id) => (
          <UserCard key={id} id={id} />
        ))}
      </ul>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
)

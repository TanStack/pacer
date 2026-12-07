# React Query Request Batching

Three components each call `useQuery` with their own `['user', id]` key. Their query functions enqueue requests in a shared Pacer `AsyncBatcher`. After 50 ms without a new item or when 10 items are queued, the batcher sends one HTTP request with the requested IDs. It matches the response by ID and resolves each query with its own user. A missing user fails only that query, while an HTTP or network failure rejects every query in the batch.

Open the browser Network panel to see the shared request and React Query Devtools to see the individual cache entries. Use **Refetch users** to run the batch again.

From the repository root, run `pnpm install` and `pnpm exec nx run @tanstack/react-pacer:build`. Then run `pnpm dev` from this example directory.

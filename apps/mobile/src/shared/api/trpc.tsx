// import React, { useState } from 'react';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { createTRPCReact, httpBatchLink } from '@trpc/react-query';
// import superjson from 'superjson';
// import type { inferRouterInputs, inferRouterOutputs, PublicAppRouter } from '@repo/trpc';
// import { authStorage } from '../lib/auth-storage';

// const trpcClient = createTRPCReact<PublicAppRouter>();
// export const trpc: ReturnType<typeof createTRPCReact<PublicAppRouter>> = trpcClient;

// export type RouterInputs = inferRouterInputs<PublicAppRouter>;
// export type RouterOutputs = inferRouterOutputs<PublicAppRouter>;

// const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/trpc/public';

// export function TRPCProvider({ children }: { children: React.ReactNode }) {
//   const [queryClient] = useState(
//     () =>
//       new QueryClient({
//         defaultOptions: {
//           queries: {
//             retry: 1,
//             staleTime: 10_000,
//           },
//         },
//       }),
//   );

//   const [client] = useState(() =>
//     trpc.createClient({
//       links: [
//         httpBatchLink({
//           url: API_URL,
//           transformer: superjson,
//           async headers() {
//             const token = await authStorage.getAccessToken();
//             return token
//               ? {
//                   Authorization: `Bearer ${token}`,
//                 }
//               : {};
//           },
//         }),
//       ],
//     }),
//   );

//   return (
//     <trpc.Provider client={client} queryClient={queryClient}>
//       <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
//     </trpc.Provider>
//   );
// }
import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createTRPCReact, httpBatchLink } from '@trpc/react-query';
import superjson from 'superjson';
import type { inferRouterInputs, inferRouterOutputs, PublicAppRouter } from '@repo/trpc';
import { authStorage } from '../lib/auth-storage';
import { apiUrlStorage } from '../lib/api-url-storage';

const trpcClient = createTRPCReact<PublicAppRouter>();
export const trpc: ReturnType<typeof createTRPCReact<PublicAppRouter>> = trpcClient;

export type RouterInputs = inferRouterInputs<PublicAppRouter>;
export type RouterOutputs = inferRouterOutputs<PublicAppRouter>;

const PLACEHOLDER_BASE_URL = 'http://placeholder.local';

export function TRPCProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            staleTime: 10_000,
          },
        },
      }),
  );

  const [client] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: PLACEHOLDER_BASE_URL,
          transformer: superjson,
          async fetch(input, init) {
            const baseUrl = await apiUrlStorage.getApiUrl();
            const requestUrl = String(input).replace(PLACEHOLDER_BASE_URL, baseUrl);
            return globalThis.fetch(requestUrl, init);
          },
          async headers() {
            const token = await authStorage.getAccessToken();
            return token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {};
          },
        }),
      ],
    }),
  );

  return (
    <trpc.Provider client={client} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}

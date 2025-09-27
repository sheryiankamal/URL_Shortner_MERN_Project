import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './app.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './router/routeTree.js';
import store from './store/store.js'
import { Provider } from 'react-redux'

export const queryClient = new QueryClient();
const router = createRouter({ routeTree, context: { queryClient, store } })

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </Provider>
  </StrictMode>
);

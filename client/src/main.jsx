import { createRoot } from 'react-dom/client'
import './index.css'
import router from './App.jsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import queryClient from './lib/queryClient.js'
import store from './lib/store.js'
import { Provider } from 'react-redux'
import SocketContextWrapper from './context/SocketContext.jsx'

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <SocketContextWrapper>    
       <RouterProvider router={router} />
      </SocketContextWrapper>
    </Provider>
  </QueryClientProvider>
)

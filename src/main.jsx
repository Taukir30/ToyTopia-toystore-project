import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './router/router.jsx'
import AuthProvider from './provider/AuthProvider.jsx'
import { HeadProvider } from 'react-head';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeadProvider>
      <AuthProvider>
        <RouterProvider router={router}></RouterProvider>
      </AuthProvider>
    </HeadProvider>
  </StrictMode>,
)

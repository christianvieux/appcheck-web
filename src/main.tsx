import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router' // React Router
import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // TanStack
import { AuthProvider } from './providers/auth'
import './styles/global.css' // Tailwindcss Style
import App from './components/App.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </QueryClientProvider>
        </AuthProvider>
    </StrictMode>
)

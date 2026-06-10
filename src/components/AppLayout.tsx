import { Outlet } from 'react-router'
import { Nav } from './Nav'

export function AppLayout() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Nav />

            <main className="mx-auto w-full max-w-6xl px-4 py-8">
                <Outlet />
            </main>
        </div>
    )
}
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { Button } from '@/shadcn/button'
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from '@/shadcn/navigation-menu'

import { useAuth } from '@/hooks/useAuth'
import { logoutUser } from '@/services/auth'
import { DarkModeSwitch } from './DarkModeSwitch'

type NavLinkItem = {
    label: string
    to: string
}

const publicNavItems: NavLinkItem[] = [
    {
        label: 'Home',
        to: '/',
    },
]

const guestNavItems: NavLinkItem[] = [
    {
        label: 'Login',
        to: '/login',
    },
    {
        label: 'Register',
        to: '/register',
    },
]

function NavMenuLink({ label, to }: NavLinkItem) {
    return (
        <NavigationMenuItem >
            <NavigationMenuLink className="rounded-md" render={<Link to={to} />}>
                {label}
            </NavigationMenuLink>
        </NavigationMenuItem>
    )
}

function getInitialDarkMode() {
    if (typeof window === 'undefined') {
        return false
    }

    const stored = localStorage.getItem('darkMode')

    if (stored === null) {
        return false
    }

    return JSON.parse(stored) as boolean
}

export function Nav() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode)

    async function handleLogout() {
        await logoutUser()
        navigate('/')
    }

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                <Link to="/" className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <span className="text-sm font-bold">AC</span>
                    </div>

                    <span className="font-heading text-xl font-semibold tracking-tight text-foreground">
                        AppCheck
                    </span>
                </Link>

                <NavigationMenu>
                    <NavigationMenuList>
                        {publicNavItems.map((item) => (
                            <NavMenuLink key={item.to} {...item} />
                        ))}

                        {!user &&
                            guestNavItems.map((item) => (
                                <NavMenuLink key={item.to} {...item} />
                            ))}

                        {user && (
                            <NavigationMenuItem>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={handleLogout}
                                    className="rounded-md"
                                >
                                    Logout
                                </Button>
                            </NavigationMenuItem>
                        )}

                        <NavigationMenuItem>
                            <DarkModeSwitch
                                isDarkMode={isDarkMode}
                                setIsDarkMode={setIsDarkMode}
                            />
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </nav>
        </header>
    )
}
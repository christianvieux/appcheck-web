import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type DarkModeSwitchProps = {
    isDarkMode: boolean
    setIsDarkMode: (isDarkMode: boolean) => void
}

export function DarkModeSwitch({
    isDarkMode,
    setIsDarkMode,
}: DarkModeSwitchProps) {
    const [mounted, setMounted] = useState(false)

    const handleToggle = () => {
        const nextMode = !isDarkMode

        setIsDarkMode(nextMode)
        localStorage.setItem('darkMode', JSON.stringify(nextMode))
    }

    useEffect(() => {
        if (mounted) {
            document.documentElement.classList.toggle('dark', isDarkMode)
        }
    }, [isDarkMode, mounted])

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDarkMode}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={handleToggle}
            className="relative inline-flex h-8 w-14 cursor-pointer items-center rounded-full border border-border bg-muted p-1 text-muted-foreground transition-colors hover:bg-muted/80 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
        >
            <span
                className="flex size-6 items-center justify-center rounded-full bg-background text-foreground shadow-sm transition-transform duration-300 data-[selected=true]:translate-x-6"
                data-selected={isDarkMode}
            >
                {isDarkMode ? (
                    <Moon className="size-3.5 text-primary" />
                ) : (
                    <Sun className="size-3.5 text-warning" />
                )}
            </span>
        </button>
    )
}

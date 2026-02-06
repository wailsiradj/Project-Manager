"use client"

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
    const [dark, setDark] = useState(false)

    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark')
            setDark(true)
        } else {
            document.documentElement.classList.remove('dark')
            setDark(false)
        }
    }, [])

    const toggleTheme = () => {
        if (dark) {
            document.documentElement.classList.remove('dark')
            localStorage.theme = 'light'
            setDark(false)
        } else {
            document.documentElement.classList.add('dark')
            localStorage.theme = 'dark'
            setDark(true)
        }
    }

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-[var(--card)] shadow-soft border border-black/5 dark:border-white/5 text-[var(--muted)] hover:text-blue-500 transition-all active:scale-90"
            aria-label="Toggle dark mode"
        >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
    )
}

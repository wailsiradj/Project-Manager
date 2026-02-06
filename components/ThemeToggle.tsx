"use client"

import { Moon } from "lucide-react"

export default function ThemeToggle() {
    return (
        <button
            type="button"
            className="relative inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[var(--card)] shadow-soft border border-black/5 dark:border-white/5 text-[var(--muted)] cursor-default select-none"
            aria-label="Dark mode enabled"
        >
            <Moon className="h-4 w-4 text-[var(--muted)]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Dark
            </span>
        </button>
    )
}

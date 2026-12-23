'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

/* Starts on the visitor's system setting; clicking switches and remembers the choice. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label="Switch between light and dark mode"
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border px-2 py-1.5 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase transition-colors hover:border-accent hover:text-foreground"
    >
      {/* The button names the mode you'd switch to. CSS picks which one shows. */}
      <span className="hidden items-center gap-1.5 dark:inline-flex">
        <Sun className="h-3.5 w-3.5" aria-hidden /> <span className="hidden sm:inline">Light</span>
      </span>
      <span className="inline-flex items-center gap-1.5 dark:hidden">
        <Moon className="h-3.5 w-3.5" aria-hidden /> <span className="hidden sm:inline">Dark</span>
      </span>
    </button>
  )
}

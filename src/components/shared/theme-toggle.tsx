import * as React from 'react'
import { Sun, Moon } from 'lucide-react'
import { cn } from '#/lib/utils'

export interface ThemeToggleProps extends React.HTMLAttributes<HTMLButtonElement> {}

// Pengalih tema Light / Dark mode
export function ThemeToggle({ className, ...props }: ThemeToggleProps) {
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    const isDarkMode =
      localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)

    setIsDark(isDarkMode)
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [])

  const toggleTheme = () => {
    const nextDark = !isDark
    setIsDark(nextDark)
    document.documentElement.classList.toggle('dark', nextDark)
    localStorage.setItem('theme', nextDark ? 'dark' : 'light')
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        'p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer outline-none no-print',
        className,
      )}
      aria-label={isDark ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'}
      title={isDark ? 'Light Mode' : 'Dark Mode'}
      {...props}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}

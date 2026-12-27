import { useTheme } from '../context/ThemeContext'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 dark:hover:bg-accent/20"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 text-text dark:text-[#E5E5E5]" />
      ) : (
        <Sun className="w-5 h-5 text-accent" />
      )}
    </button>
  )
}

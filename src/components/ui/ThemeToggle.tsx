import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={cn(
        'transition-all duration-300 rounded-full p-2',
        'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary-light',
        className
      )}
      aria-label={theme === 'dark' ? 'تغییر به تم روشن' : 'تغییر به تم تیره'}
    >
      <Sun
        className={cn('h-5 w-5 transition-all duration-300', theme === 'dark' && 'hidden')}
      />
      <Moon
        className={cn('h-5 w-5 transition-all duration-300', theme === 'light' && 'hidden')}
      />
    </Button>
  )
}

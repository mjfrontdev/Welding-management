import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'secondary'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors duration-300',
        {
          default: 'bg-primary/10 text-primary dark:bg-primary/30 dark:text-primary-light',
          success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
          warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
          danger: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
          secondary: 'bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-200',
        }[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }

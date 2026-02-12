import { cn, toPersianNumber } from '@/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  showLabel?: boolean
  className?: string
}

function Progress({ value, max = 100, showLabel = true, className }: ProgressProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className={cn('w-full', className)}>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-300">
        <div
          className="h-full rounded-full bg-primary dark:bg-primary-light transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 font-numbers">
          {toPersianNumber(Math.round(percent))}٪
        </p>
      )}
    </div>
  )
}

export { Progress }

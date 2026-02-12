import { useState } from 'react'
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

interface PageGuideProps {
  title: string
  description: string
  steps?: string[]
  className?: string
}

export function PageGuide({ title, description, steps = [], className }: PageGuideProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card className={cn('border-primary/30 bg-primary/5 dark:bg-primary/10', className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3 p-4 text-right hover:bg-primary/5 dark:hover:bg-primary/10 rounded-xl transition-colors"
      >
        <div className="flex items-center gap-2 text-primary-dark dark:text-slate-100">
          <HelpCircle className="h-5 w-5 text-primary dark:text-primary-light flex-shrink-0" />
          <span className="font-medium">راهنمای این صفحه</span>
        </div>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-slate-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-slate-500" />
        )}
      </button>
      {isOpen && (
        <CardContent className="pt-0 pb-4">
          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <div>
              <p className="font-medium text-primary-dark dark:text-slate-100 mb-1">{title}</p>
              <p>{description}</p>
            </div>
            {steps.length > 0 && (
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200 mb-2">نحوه استفاده:</p>
                <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  {steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}

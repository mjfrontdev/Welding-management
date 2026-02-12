import { useState } from 'react'
import { GripVertical, Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { ProjectStage, StageStatus } from '@/types'

const statusOptions: { value: StageStatus; label: string }[] = [
  { value: 'pending', label: 'در انتظار' },
  { value: 'in_progress', label: 'در حال انجام' },
  { value: 'done', label: 'انجام شده' },
  { value: 'approved', label: 'تایید شده' },
  { value: 'rejected', label: 'رد شده' },
]

function generateStageId(): string {
  return 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2)
}

interface StageManagerProps {
  stages: ProjectStage[]
  onChange: (stages: ProjectStage[]) => void
  disabled?: boolean
}

export function StageManager({ stages, onChange, disabled }: StageManagerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const addStage = () => {
    const newStage: ProjectStage = {
      id: generateStageId(),
      title: `مرحله ${stages.length + 1}`,
      order: stages.length + 1,
      status: 'pending',
    }
    onChange([...stages, newStage])
    setExpandedId(newStage.id)
  }

  const removeStage = (id: string) => {
    const next = stages
      .filter((s) => s.id !== id)
      .map((s, i) => ({ ...s, order: i + 1 }))
    onChange(next)
    if (expandedId === id) setExpandedId(null)
  }

  const updateStage = (id: string, updates: Partial<ProjectStage>) => {
    onChange(
      stages.map((s) => (s.id === id ? { ...s, ...updates } : s))
    )
  }

  const moveStage = (index: number, direction: 'up' | 'down') => {
    const newStages = [...stages]
    const target = direction === 'up' ? index - 1 : index + 1
    if (target < 0 || target >= newStages.length) return
    ;[newStages[index], newStages[target]] = [newStages[target], newStages[index]]
    newStages.forEach((s, i) => (s.order = i + 1))
    onChange(newStages)
  }

  const sortedStages = [...stages].sort((a, b) => a.order - b.order)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-primary-dark dark:text-slate-200">مراحل پروژه</span>
        {!disabled && (
          <Button type="button" variant="outline" size="sm" onClick={addStage} className="gap-1">
            <Plus className="h-4 w-4" />
            افزودن مرحله
          </Button>
        )}
      </div>
      <ul className="space-y-2">
        {sortedStages.map((stage, index) => (
          <li
            key={stage.id}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 overflow-hidden"
          >
            <div className="flex items-center gap-2 p-3">
              {!disabled && (
                <div className="flex flex-col gap-0">
                  <button
                    type="button"
                    className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 disabled:opacity-40"
                    onClick={() => moveStage(index, 'up')}
                    disabled={index === 0}
                    aria-label="جابجا به بالا"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 disabled:opacity-40"
                    onClick={() => moveStage(index, 'down')}
                    disabled={index === sortedStages.length - 1}
                    aria-label="جابجا به پایین"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              )}
              <GripVertical className="h-4 w-4 text-slate-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                {disabled ? (
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{stage.title}</span>
                ) : (
                  <input
                    className="w-full rounded border border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-primary"
                    value={stage.title}
                    onChange={(e) => updateStage(stage.id, { title: e.target.value })}
                    placeholder="عنوان مرحله"
                  />
                )}
              </div>
              {!disabled && (
                <select
                  className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-sm text-slate-800 dark:text-slate-100"
                  value={stage.status}
                  onChange={(e) => updateStage(stage.id, { status: e.target.value as StageStatus })}
                >
                  {statusOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              )}
              {!disabled && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={() => removeStage(stage.id)}
                  aria-label="حذف مرحله"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setExpandedId(expandedId === stage.id ? null : stage.id)}
              >
                {expandedId === stage.id ? 'بستن' : 'جزئیات'}
              </Button>
            </div>
            {expandedId === stage.id && (
              <div className="border-t border-slate-200 dark:border-slate-700 p-3 space-y-3 bg-slate-50 dark:bg-slate-800/80">
                <Input
                  label="توضیحات مرحله"
                  value={stage.description ?? ''}
                  onChange={(e) => updateStage(stage.id, { description: e.target.value })}
                  placeholder="اختیاری"
                  disabled={disabled}
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="تاریخ شروع برنامه‌ریزی"
                    value={stage.plannedStart ?? ''}
                    onChange={(e) => updateStage(stage.id, { plannedStart: e.target.value })}
                    placeholder="مثال: ۱۴۰۲/۰۸/۰۱"
                    disabled={disabled}
                  />
                  <Input
                    label="تاریخ پایان برنامه‌ریزی"
                    value={stage.plannedEnd ?? ''}
                    onChange={(e) => updateStage(stage.id, { plannedEnd: e.target.value })}
                    placeholder="مثال: ۱۴۰۲/۰۸/۱۵"
                    disabled={disabled}
                  />
                </div>
                <Input
                  label="مسئول"
                  value={stage.responsible ?? ''}
                  onChange={(e) => updateStage(stage.id, { responsible: e.target.value })}
                  placeholder="اختیاری"
                  disabled={disabled}
                />
                {!disabled && (
                  <Input
                    label="مدت تخمینی (روز)"
                    type="number"
                    min={1}
                    value={stage.expectedDurationDays ?? ''}
                    onChange={(e) =>
                      updateStage(stage.id, {
                        expectedDurationDays: e.target.value ? parseInt(e.target.value, 10) : undefined,
                      })
                    }
                    placeholder="عدد"
                  />
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

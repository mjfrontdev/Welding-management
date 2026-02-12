import { Link } from 'react-router-dom'
import { FileText, Upload, ArrowLeft } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { PageGuide } from '@/components/ui/PageGuide'
import { useProjects } from '@/context/ProjectsContext'
import { useState } from 'react'

export function ContractorDashboard() {
  const { projects, addWeldReport } = useProjects()
  const activeProjects = projects.filter((p) => p.status === 'active' || p.status === 'in_progress')
  const [showReportForm, setShowReportForm] = useState(false)
  const [selectedProjectId, setSelectedProjectId] = useState<string>('')
  const [selectedStageId, setSelectedStageId] = useState<string>('')
  const [description, setDescription] = useState('')

  const selectedProject = projects.find((p) => p.id === selectedProjectId)

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim() || !selectedProjectId || !selectedStageId) return
    addWeldReport(selectedProjectId, selectedStageId, description.trim())
    setDescription('')
    setSelectedProjectId('')
    setSelectedStageId('')
    setShowReportForm(false)
  }

  return (
    <div className="space-y-8">
      <PageGuide
        title="پنل پیمانکار / جوشکار"
        description="این داشبورد مخصوص پیمانکار و جوشکار است. پیمانکار پروژه‌های فعال خود را می‌بیند و می‌تواند برای هر مرحله از پروژه گزارش جوش ثبت کند. گزارش‌ها برای تایید به ناظر ارسال می‌شوند."
        steps={[
          'فقط پروژه‌های فعال و در حال اجرا نمایش داده می‌شوند',
          'برای ثبت گزارش جوش روی «ثبت گزارش جوش» کلیک کنید',
          'پروژه و مرحله مورد نظر را انتخاب کرده و توضیحات را بنویسید',
          'گزارش پس از ثبت برای بررسی ناظر ارسال می‌شود',
        ]}
      />
      <h2 className="text-xl font-semibold text-primary-dark dark:text-slate-100">پروژه‌های فعال</h2>

      {showReportForm && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              ثبت گزارش جوش
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setShowReportForm(false)}>
              انصراف
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitReport} className="space-y-4 max-w-lg">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-primary-dark dark:text-slate-200">پروژه</label>
                <select
                  className="flex h-10 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 transition-colors duration-300"
                  value={selectedProjectId}
                  onChange={(e) => {
                    setSelectedProjectId(e.target.value)
                    setSelectedStageId('')
                  }}
                >
                  <option value="">انتخاب کنید</option>
                  {activeProjects.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              {selectedProject && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-primary-dark dark:text-slate-200">مرحله</label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 transition-colors duration-300"
                    value={selectedStageId}
                    onChange={(e) => setSelectedStageId(e.target.value)}
                  >
                    <option value="">انتخاب کنید</option>
                    {selectedProject.stages.map((s) => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>
              )}
              <Input
                label="توضیحات گزارش"
                placeholder="شرح کار انجام‌شده..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 p-6 text-center text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
                <Upload className="h-8 w-8 mx-auto mb-2 text-slate-400 dark:text-slate-500" />
                آپلود عکس (نمایشی)
              </div>
              <Button type="submit">ثبت گزارش</Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button onClick={() => setShowReportForm(true)} className="gap-2">
          <FileText className="h-4 w-4" />
          ثبت گزارش جوش
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {activeProjects.map((project) => (
          <Card key={project.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <CardTitle className="text-base">{project.title}</CardTitle>
              <Badge variant={project.status === 'in_progress' ? 'warning' : 'default'}>
                {project.status === 'in_progress' ? 'در حال اجرا' : 'فعال'}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">{project.code}</p>
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">مراحل:</p>
                {project.stages.map((stage) => (
                  <div key={stage.id} className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300">
                    <span>{stage.title}</span>
                    <StageBadge status={stage.status} />
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <Link to={`/project/${project.id}`}>
                  <Button variant="outline" size="sm" className="gap-1">
                    <ArrowLeft className="h-4 w-4" />
                    جزئیات
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function StageBadge({ status }: { status: string }) {
  if (status === 'approved') return <Badge variant="success">تایید شد</Badge>
  if (status === 'pending') return <Badge variant="secondary">در انتظار</Badge>
  if (status === 'in_progress') return <Badge variant="warning">در انتظار تایید</Badge>
  return <Badge>{status}</Badge>
}

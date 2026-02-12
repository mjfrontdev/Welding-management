import { Link } from 'react-router-dom'
import { Plus, ArrowLeft, Flame, Fuel, Building2 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { PageGuide } from '@/components/ui/PageGuide'
import { Input } from '@/components/ui/Input'
import { StageManager } from '@/components/project/StageManager'
import { ProjectQRCode } from '@/components/project/ProjectQRCode'
import { useProjects } from '@/context/ProjectsContext'
import { useAuth } from '@/context/AuthContext'
import type { ProjectStatus, Project, ProjectStage } from '@/types'
import { useState } from 'react'

const typeIcons = { welding: Flame, gas: Fuel, industrial: Building2 }
const typeLabels: Record<Project['type'], string> = {
  welding: 'جوشکاری',
  gas: 'گازرسانی',
  industrial: 'صنعتی',
}
const statusLabels: Record<ProjectStatus, string> = {
  draft: 'پیش‌نویس',
  active: 'فعال',
  in_progress: 'در حال اجرا',
  completed: 'تکمیل شده',
}

function createDefaultStages(): ProjectStage[] {
  const id = () => 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2)
  return [
    { id: id(), title: 'مرحله ۱', order: 1, status: 'pending' },
    { id: id(), title: 'مرحله ۲', order: 2, status: 'pending' },
    { id: id(), title: 'مرحله ۳', order: 3, status: 'pending' },
  ]
}

export function EmployerDashboard() {
  const { user } = useAuth()
  const { projects, addProject } = useProjects()
  const [showNewForm, setShowNewForm] = useState(false)
  const [form, setForm] = useState({
    title: '',
    code: '',
    type: 'welding' as Project['type'],
    status: 'active' as ProjectStatus,
    description: '',
    location: '',
    startDate: '',
    endDate: '',
    budgetAmount: '',
    budgetCurrency: 'IRR',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    employerName: user?.name ?? '',
    stages: createDefaultStages(),
  })

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    addProject({
      title: form.title.trim(),
      code: form.code.trim(),
      type: form.type,
      status: form.status,
      description: form.description.trim() || undefined,
      location: form.location.trim() || undefined,
      startDate: form.startDate.trim() || undefined,
      endDate: form.endDate.trim() || undefined,
      budgetAmount: form.budgetAmount ? Number(form.budgetAmount) : undefined,
      budgetCurrency: form.budgetCurrency || undefined,
      contactName: form.contactName.trim() || undefined,
      contactPhone: form.contactPhone.trim() || undefined,
      contactEmail: form.contactEmail.trim() || undefined,
      employerName: form.employerName.trim() || undefined,
      stages: form.stages,
    })
    setForm({
      title: '',
      code: '',
      type: 'welding',
      status: 'active',
      description: '',
      location: '',
      startDate: '',
      endDate: '',
      budgetAmount: '',
      budgetCurrency: 'IRR',
      contactName: '',
      contactPhone: '',
      contactEmail: '',
      employerName: user?.name ?? '',
      stages: createDefaultStages(),
    })
    setShowNewForm(false)
  }

  return (
    <div className="space-y-8">
      <PageGuide
        title="پنل کارفرما"
        description="این داشبورد مخصوص کارفرماست. کارفرما می‌تواند پروژه‌های جوشکاری و گازرسانی را مدیریت کند، پروژه جدید ثبت نماید و مراحل را تنظیم کند."
        steps={[
          'برای ثبت پروژه جدید روی «ثبت پروژه جدید» کلیک کنید',
          'اطلاعات پروژه (عنوان، نوع، محل، بودجه، تماس و...) و مراحل را پر کنید',
          'می‌توانید مراحل را اضافه/حذف/جابجا یا ویرایش کنید',
          'برای مشاهده جزئیات هر پروژه روی «جزئیات» کلیک کنید',
        ]}
      />
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-primary-dark dark:text-slate-100">لیست پروژه‌ها</h2>
        <Button type="button" onClick={() => setShowNewForm(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          ثبت پروژه جدید
        </Button>
      </div>

      {showNewForm && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>ثبت پروژه جدید</CardTitle>
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowNewForm(false)}>
              انصراف
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddProject} className="flex flex-col gap-6 max-w-2xl">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="عنوان پروژه"
                  placeholder="مثال: جوشکاری خط لوله گاز"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
                <Input
                  label="کد پروژه"
                  placeholder="مثال: PRJ-۱۴۰۲-۰۱"
                  value={form.code}
                  onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-primary-dark dark:text-slate-200">نوع پروژه</label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 transition-colors duration-300"
                    value={form.type}
                    onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as Project['type'] }))}
                  >
                    <option value="welding">{typeLabels.welding}</option>
                    <option value="gas">{typeLabels.gas}</option>
                    <option value="industrial">{typeLabels.industrial}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-primary-dark dark:text-slate-200">وضعیت</label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 transition-colors duration-300"
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ProjectStatus }))}
                  >
                    <option value="draft">{statusLabels.draft}</option>
                    <option value="active">{statusLabels.active}</option>
                    <option value="in_progress">{statusLabels.in_progress}</option>
                    <option value="completed">{statusLabels.completed}</option>
                  </select>
                </div>
              </div>
              <Input
                label="توضیحات پروژه"
                placeholder="شرح کوتاه از پروژه..."
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
              <Input
                label="محل اجرای پروژه"
                placeholder="مثال: تهران، منطقه ۳"
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="تاریخ شروع"
                  placeholder="۱۴۰۲/۰۸/۰۱"
                  value={form.startDate}
                  onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                />
                <Input
                  label="تاریخ پایان"
                  placeholder="۱۴۰۲/۱۰/۳۰"
                  value={form.endDate}
                  onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="بودجه (عدد)"
                  type="number"
                  min={0}
                  placeholder="مثال: 850000000"
                  value={form.budgetAmount}
                  onChange={(e) => setForm((f) => ({ ...f, budgetAmount: e.target.value }))}
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-primary-dark dark:text-slate-200">واحد پول</label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 transition-colors duration-300"
                    value={form.budgetCurrency}
                    onChange={(e) => setForm((f) => ({ ...f, budgetCurrency: e.target.value }))}
                  >
                    <option value="IRR">ریال</option>
                    <option value="USD">دلار</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="نام تماس"
                  placeholder="نام مسئول"
                  value={form.contactName}
                  onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))}
                />
                <Input
                  label="تلفن"
                  placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                  value={form.contactPhone}
                  onChange={(e) => setForm((f) => ({ ...f, contactPhone: e.target.value }))}
                />
                <Input
                  label="ایمیل"
                  type="email"
                  placeholder="email@example.com"
                  value={form.contactEmail}
                  onChange={(e) => setForm((f) => ({ ...f, contactEmail: e.target.value }))}
                />
              </div>
              <Input
                label="نام کارفرما / شرکت"
                placeholder="برای نمایش در کارت پروژه"
                value={form.employerName}
                onChange={(e) => setForm((f) => ({ ...f, employerName: e.target.value }))}
              />
              <StageManager
                stages={form.stages}
                onChange={(stages) => setForm((f) => ({ ...f, stages }))}
              />
              <div className="flex gap-2">
                <Button type="submit">ثبت پروژه</Button>
                <Button type="button" variant="ghost" onClick={() => setShowNewForm(false)}>
                  انصراف
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const TypeIcon = typeIcons[project.type]
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-primary/10 dark:bg-primary/30 p-2">
            <TypeIcon className="h-5 w-5 text-primary dark:text-primary-light" />
          </div>
          <div>
            <CardTitle className="text-base">
              <Link to={`/project/${project.id}`} className="hover:text-primary dark:hover:text-primary-light">
                {project.title}
              </Link>
            </CardTitle>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{project.code}</p>
          </div>
        </div>
        <Badge variant={project.status === 'completed' ? 'success' : project.status === 'in_progress' ? 'warning' : 'default'}>
          {statusLabels[project.status]}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">درصد پیشرفت</p>
          <Progress value={project.progress} />
        </div>
        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
          <span>کارفرما: {project.employerName}</span>
          <Link to={`/project/${project.id}`}>
            <Button variant="ghost" size="sm" className="gap-1">
              <ArrowLeft className="h-4 w-4" />
              جزئیات
            </Button>
          </Link>
        </div>
        <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-700">
          <ProjectQRCode
            projectUrl={typeof window !== 'undefined' ? `${window.location.origin}/project/${project.id}` : `/project/${project.id}`}
            projectTitle={project.title}
            size={80}
            showDownload
            compact
          />
          {project.weldReports.some((r) => r.status === 'pending') && (
            <Badge variant="warning">گزارش در انتظار تایید ناظر</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

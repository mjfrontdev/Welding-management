import { useParams, Link } from 'react-router-dom'
import { ArrowRight, Flame, Fuel, Building2, MapPin, Calendar, Phone, Mail } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { StageManager } from '@/components/project/StageManager'
import { ProjectQRCode } from '@/components/project/ProjectQRCode'
import { useProjects } from '@/context/ProjectsContext'
import { toPersianNumber } from '@/lib/utils'
import type { ProjectStatus, StageStatus } from '@/types'
import { PageGuide } from '@/components/ui/PageGuide'
import { useState } from 'react'

const typeIcons = { welding: Flame, gas: Fuel, industrial: Building2 }
const typeLabels = { welding: 'جوشکاری', gas: 'گازرسانی', industrial: 'صنعتی' }
const statusLabels: Record<ProjectStatus, string> = {
  draft: 'پیش‌نویس',
  active: 'فعال',
  in_progress: 'در حال اجرا',
  completed: 'تکمیل شده',
}
const stageStatusLabels: Record<StageStatus, string> = {
  pending: 'در انتظار',
  in_progress: 'در حال انجام',
  done: 'انجام شده',
  approved: 'تایید شده',
  rejected: 'رد شده',
}

function getProjectPageUrl(projectId: string): string {
  if (typeof window === 'undefined') return ''
  return `${window.location.origin}/project/${projectId}`
}

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const { getProjectById, updateProjectStages } = useProjects()
  const project = id ? getProjectById(id) : undefined
  const [editingStages, setEditingStages] = useState(false)
  const dashboardPath = user ? (user.role === 'employer' ? '/dashboard/employer' : user.role === 'contractor' ? '/dashboard/contractor' : '/dashboard/inspector') : '/login'

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 dark:text-slate-400">پروژه یافت نشد.</p>
        <Link to={dashboardPath}>
          <Button variant="outline" className="mt-4">بازگشت به داشبورد</Button>
        </Link>
      </div>
    )
  }

  const TypeIcon = typeIcons[project.type]

  return (
    <div className="space-y-8">
      <PageGuide
        title="جزئیات پروژه"
        description="این صفحه اطلاعات کامل یک پروژه را نمایش می‌دهد: نوع پروژه، وضعیت، درصد پیشرفت، مراحل پروژه و گزارش‌های جوش ثبت‌شده. هر گزارش وضعیت تایید یا رد ناظر را نشان می‌دهد."
        steps={[
          'اطلاعات کلی پروژه (عنوان، کد، نوع، کارفرما) در بالای صفحه است',
          'نوار پیشرفت درصد تکمیل پروژه را نشان می‌دهد',
          'جدول مراحل، وضعیت هر مرحله (در انتظار، در حال انجام، تایید شده و...) را نمایش می‌دهد',
          'گزارش‌های جوش با وضعیت تایید/رد ناظر و نظر فنی او نمایش داده می‌شوند',
        ]}
      />
      <div className="flex items-center justify-between">
        <Link to={dashboardPath}>
          <Button variant="ghost" size="sm" className="gap-1">
            <ArrowRight className="h-4 w-4" />
            بازگشت
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-primary/10 dark:bg-primary/30 p-3">
              <TypeIcon className="h-6 w-6 text-primary dark:text-primary-light" />
            </div>
            <div>
              <CardTitle className="text-xl">{project.title}</CardTitle>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{project.code} — {typeLabels[project.type]}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">کارفرما: {project.employerName}</p>
            </div>
          </div>
          <Badge
            variant={
              project.status === 'completed'
                ? 'success'
                : project.status === 'in_progress'
                  ? 'warning'
                  : 'default'
            }
          >
            {statusLabels[project.status]}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">درصد پیشرفت</p>
            <Progress value={project.progress} />
          </div>
          {(project.description || project.location || project.startDate || project.endDate || project.budgetAmount != null || project.contactName || project.contactPhone || project.contactEmail) && (
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700">
              {project.description && (
                <p className="text-sm text-slate-700 dark:text-slate-300">{project.description}</p>
              )}
              {project.location && (
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span>{project.location}</span>
                </div>
              )}
              {(project.startDate || project.endDate) && (
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Calendar className="h-4 w-4 flex-shrink-0" />
                  <span>
                    {project.startDate && project.endDate
                      ? `${project.startDate} تا ${project.endDate}`
                      : project.startDate || project.endDate}
                  </span>
                </div>
              )}
              {project.budgetAmount != null && (
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  بودجه: {toPersianNumber(project.budgetAmount.toLocaleString('fa-IR'))} {project.budgetCurrency === 'USD' ? 'دلار' : 'ریال'}
                </p>
              )}
              {(project.contactName || project.contactPhone || project.contactEmail) && (
                <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
                  {project.contactName && <span>{project.contactName}</span>}
                  {project.contactPhone && (
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" />
                      {project.contactPhone}
                    </span>
                  )}
                  {project.contactEmail && (
                    <a href={`mailto:${project.contactEmail}`} className="flex items-center gap-1 text-primary dark:text-primary-light hover:underline">
                      <Mail className="h-3.5 w-3.5" />
                      {project.contactEmail}
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>مراحل پروژه</CardTitle>
          {user?.role === 'employer' && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setEditingStages(!editingStages)}
            >
              {editingStages ? 'اتمام ویرایش' : 'ویرایش مراحل'}
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {editingStages && user?.role === 'employer' ? (
            <StageManager
              stages={project.stages}
              onChange={(stages) => updateProjectStages(project.id, stages)}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="py-3 px-4 font-medium text-slate-600 dark:text-slate-400">ردیف</th>
                    <th className="py-3 px-4 font-medium text-slate-600 dark:text-slate-400">مرحله</th>
                    <th className="py-3 px-4 font-medium text-slate-600 dark:text-slate-400">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {project.stages
                    .sort((a, b) => a.order - b.order)
                    .map((stage, i) => (
                      <tr key={stage.id} className="border-b border-slate-100 dark:border-slate-700">
                        <td className="py-3 px-4 font-numbers text-slate-700 dark:text-slate-300">{toPersianNumber(i + 1)}</td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{stage.title}</td>
                        <td className="py-3 px-4">
                          <Badge
                            variant={
                              stage.status === 'approved'
                                ? 'success'
                                : stage.status === 'rejected'
                                  ? 'danger'
                                  : stage.status === 'in_progress'
                                    ? 'warning'
                                    : 'secondary'
                            }
                          >
                            {stageStatusLabels[stage.status]}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>کد QR پروژه</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectQRCode
            projectUrl={getProjectPageUrl(project.id)}
            projectTitle={project.title}
            size={220}
            showDownload
          />
        </CardContent>
      </Card>

      {project.weldReports.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>گزارش‌های جوش</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {project.weldReports.map((report) => {
                const stage = project.stages.find((s) => s.id === report.stageId)
                return (
                  <div
                    key={report.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 p-4 space-y-2 transition-colors duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{stage?.title}</span>
                      <Badge
                        variant={
                          report.status === 'approved'
                            ? 'success'
                            : report.status === 'rejected'
                              ? 'danger'
                              : 'warning'
                        }
                      >
                        {report.status === 'approved'
                          ? 'تایید شده'
                          : report.status === 'rejected'
                            ? 'رد شده'
                            : 'در انتظار تایید'}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{report.description}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">ارسال: {report.submittedAt}</p>
                    {report.inspectorNote && (
                      <p className="text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30 rounded p-2 mt-2">
                        نظر ناظر: {report.inspectorNote}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useProjects } from '@/context/ProjectsContext'
import { useState, useMemo } from 'react'
import { CheckCircle, XCircle, FileText } from 'lucide-react'
import type { WeldReport } from '@/types'
import { PageGuide } from '@/components/ui/PageGuide'

type ReportWithTitle = WeldReport & { projectTitle: string }

export function InspectorDashboard() {
  const { projects, updateReportStatus } = useProjects()
  const reports = useMemo(
    () => projects.flatMap((p) => p.weldReports.map((r) => ({ ...r, projectTitle: p.title }))),
    [projects]
  )
  const [inspectorNote, setInspectorNote] = useState<Record<string, string>>({})

  const handleApprove = (report: ReportWithTitle) => {
    updateReportStatus(report.projectId, report.id, 'approved', inspectorNote[report.id])
  }

  const handleReject = (report: ReportWithTitle) => {
    updateReportStatus(report.projectId, report.id, 'rejected', inspectorNote[report.id])
  }

  const pendingReports = reports.filter((r) => r.status === 'pending')

  return (
    <div className="space-y-8">
      <PageGuide
        title="پنل ناظر / بازرس"
        description="این داشبورد مخصوص ناظر و بازرس فنی است. ناظر گزارش‌های جوش ثبت‌شده توسط پیمانکاران را بررسی و تایید یا رد می‌کند. می‌تواند نظر فنی خود را هم اضافه کند."
        steps={[
          'لیست همه گزارش‌های جوش ثبت‌شده را می‌بینید',
          'گزارش‌های «در انتظار تایید» نیاز به بررسی دارند',
          'می‌توانید نظر فنی (اختیاری) بنویسید',
          'با دکمه تایید یا رد، گزارش را تایید یا رد کنید',
        ]}
      />
      <h2 className="text-xl font-semibold text-primary-dark dark:text-slate-100">گزارش‌های ثبت‌شده</h2>

      {pendingReports.length > 0 && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {pendingReports.length} گزارش در انتظار بررسی
        </p>
      )}

      <div className="space-y-6">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 dark:bg-primary/30 p-2">
                  <FileText className="h-5 w-5 text-primary dark:text-primary-light" />
                </div>
                <div>
                  <CardTitle className="text-base">{report.projectTitle}</CardTitle>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">ارسال: {report.submittedAt}</p>
                </div>
              </div>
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
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-700 dark:text-slate-300">{report.description}</p>
              {report.status === 'pending' && (
                <div className="flex flex-col gap-3 pt-2">
                  <textarea
                    className="min-h-[80px] w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 transition-colors duration-300"
                    placeholder="نظر فنی (اختیاری)"
                    value={inspectorNote[report.id] ?? ''}
                    onChange={(e) =>
                      setInspectorNote((prev) => ({ ...prev, [report.id]: e.target.value }))
                    }
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="gap-1"
                      onClick={() => handleApprove(report)}
                    >
                      <CheckCircle className="h-4 w-4" />
                      تایید
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      className="gap-1"
                      onClick={() => handleReject(report)}
                    >
                      <XCircle className="h-4 w-4" />
                      رد
                    </Button>
                  </div>
                </div>
              )}
              {report.status === 'approved' && report.inspectorNote && (
                <p className="text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg p-3">
                  نظر ناظر: {report.inspectorNote}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {reports.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-slate-500 dark:text-slate-400">
            هنوز گزارشی برای بررسی ثبت نشده است.
          </CardContent>
        </Card>
      )}
    </div>
  )
}

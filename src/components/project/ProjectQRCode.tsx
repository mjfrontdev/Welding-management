import { useState, useEffect } from 'react'
import { Download, QrCode } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import QRCode from 'qrcode'

interface ProjectQRCodeProps {
  /** آدرس کامل صفحه پروژه (برای اسکن توسط جوشکار) */
  projectUrl: string
  /** عنوان پروژه برای نام فایل دانلود */
  projectTitle?: string
  /** سایز تصویر QR (پیکسل) */
  size?: number
  /** نمایش دکمه دانلود */
  showDownload?: boolean
  /** نمایش به صورت فشرده (فقط آیکون و در صورت کلیک نمایش بزرگ) */
  compact?: boolean
  className?: string
}

export function ProjectQRCode({
  projectUrl,
  projectTitle = 'project',
  size = 200,
  showDownload = true,
  compact = false,
  className = '',
}: ProjectQRCodeProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!projectUrl) return
    QRCode.toDataURL(projectUrl, { width: size, margin: 2 })
      .then(setDataUrl)
      .catch((e) => setError(e instanceof Error ? e.message : 'خطا در ساخت QR'))
  }, [projectUrl, size])

  const handleDownload = () => {
    if (!dataUrl) return
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = `qr-${projectTitle.replace(/\s+/g, '-')}.png`
    link.click()
  }

  if (error) {
    return (
      <div className={`rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-700 dark:text-red-300 ${className}`}>
        {error}
      </div>
    )
  }

  if (!dataUrl) {
    return (
      <div className={`flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6 ${className}`}>
        <span className="text-sm text-slate-500 dark:text-slate-400">در حال ساخت QR...</span>
      </div>
    )
  }

  if (compact) {
    return (
      <div className={`flex flex-col items-center gap-2 ${className}`}>
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 hover:border-primary dark:hover:border-primary-light transition-colors"
          title="نمایش QR پروژه"
        >
          <img src={dataUrl} alt="QR Code" className="h-16 w-16" />
        </a>
        {showDownload && (
          <Button type="button" variant="ghost" size="sm" onClick={handleDownload} className="gap-1">
            <Download className="h-4 w-4" />
            دانلود QR
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4 ${className}`}>
      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
        <QrCode className="h-5 w-5" />
        <span className="text-sm font-medium">کد QR پروژه (برای جوشکار)</span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
        با اسکن این کد، صفحه اطلاعات پروژه روی موبایل باز می‌شود.
      </p>
      <img src={dataUrl} alt="QR Code" className="rounded-lg border border-slate-200 dark:border-slate-600" style={{ width: size, height: size }} />
      {showDownload && (
        <Button type="button" variant="outline" size="sm" onClick={handleDownload} className="gap-2">
          <Download className="h-4 w-4" />
          دانلود تصویر QR
        </Button>
      )}
    </div>
  )
}

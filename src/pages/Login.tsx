import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, HardHat, ClipboardCheck, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { PageGuide } from '@/components/ui/PageGuide'
import { useAuth } from '@/context/AuthContext'
import type { Role } from '@/types'
import { cn } from '@/lib/utils'

const roles: { role: Role; label: string; icon: typeof Briefcase; path: string }[] = [
  { role: 'employer', label: 'کارفرما', icon: Briefcase, path: '/dashboard/employer' },
  { role: 'contractor', label: 'پیمانکار / جوشکار', icon: HardHat, path: '/dashboard/contractor' },
  { role: 'inspector', label: 'ناظر / بازرس', icon: ClipboardCheck, path: '/dashboard/inspector' },
]

export function Login() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [name, setName] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole) return
    const displayName = name.trim() || (selectedRole === 'employer' ? 'کارفرما' : selectedRole === 'contractor' ? 'پیمانکار' : 'ناظر')
    login(selectedRole, displayName)
    const path = roles.find((r) => r.role === selectedRole)?.path ?? '/dashboard/employer'
    navigate(path)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface-light dark:bg-[#0f172a] p-4 transition-colors duration-300">
      <div className="absolute top-4 left-4">
        <ThemeToggle />
      </div>
      <PageGuide
        title="صفحه ورود"
        description="این صفحه برای ورود به سامانه مدیریت پروژه‌های جوشکاری و گازرسانی است. در حالت دمو، بدون رمزعبور می‌توانید با انتخاب یکی از نقش‌ها (کارفرما، پیمانکار یا ناظر) وارد شوید."
        steps={[
          'نقش خود را انتخاب کنید (کارفرما، پیمانکار یا ناظر)',
          'در صورت تمایل نام خود را وارد کنید (برای نمایش در داشبورد)',
          'روی دکمه «ورود به پنل» کلیک کنید',
        ]}
        className="mb-6 w-full max-w-md"
      />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <LayoutDashboard className="h-12 w-12 text-primary dark:text-primary-light" />
          </div>
          <CardTitle>سامانه مدیریت پروژه‌های جوشکاری و گازرسانی</CardTitle>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">ورود به‌عنوان نقش مورد نظر (دمو)</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <p className="text-sm font-medium text-primary-dark dark:text-slate-200 mb-3">نقش خود را انتخاب کنید:</p>
              <div className="space-y-2">
                {roles.map(({ role, label, icon: Icon }) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg border-2 px-4 py-3 text-right transition-colors duration-300',
                      selectedRole === role
                        ? 'border-primary bg-primary/5 text-primary dark:border-primary-light dark:bg-primary/20 dark:text-primary-light'
                        : 'border-slate-200 hover:border-slate-300 dark:border-slate-600 dark:hover:border-slate-500'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <Input
              label="نام (اختیاری)"
              placeholder="برای نمایش در داشبورد"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit" className="w-full" disabled={!selectedRole}>
              ورود به پنل
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

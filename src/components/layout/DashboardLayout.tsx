import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Briefcase, HardHat, ClipboardCheck, LogOut, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'
import type { Role } from '@/types'

const roleConfig: Record<Role, { title: string; path: string; icon: typeof Briefcase }> = {
  employer: { title: 'پنل کارفرما', path: '/dashboard/employer', icon: Briefcase },
  contractor: { title: 'پنل پیمانکار', path: '/dashboard/contractor', icon: HardHat },
  inspector: { title: 'پنل ناظر', path: '/dashboard/inspector', icon: ClipboardCheck },
}

export function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (!user) return null

  const config = roleConfig[user.role]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex bg-surface-light dark:bg-[#0f172a] transition-colors duration-300">
      <aside className="w-64 border-e border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] flex flex-col transition-colors duration-300">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-8 w-8 text-primary dark:text-primary-light" />
            <span className="font-semibold text-primary-dark dark:text-slate-100">مدیریت پروژه</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">جوشکاری و گازرسانی</p>
        </div>
        <nav className="flex-1 p-4">
          <Link
            to={config.path}
            className={cn(
              'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-300',
              location.pathname === config.path
                ? 'bg-primary text-white dark:bg-primary-light'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
            )}
          >
            <config.icon className="h-5 w-5" />
            {config.title}
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-slate-700">
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            خروج
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 border-b border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-[#111827]/95 backdrop-blur px-8 py-4 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-primary-dark dark:text-slate-100">{config.title}</h1>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <span className="text-sm text-slate-600 dark:text-slate-400">{user.name}</span>
            </div>
          </div>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

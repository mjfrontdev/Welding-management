import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { ThemeProvider } from '@/context/ThemeContext'
import { ProjectsProvider } from '@/context/ProjectsContext'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Login } from '@/pages/Login'
import { EmployerDashboard } from '@/pages/EmployerDashboard'
import { ContractorDashboard } from '@/pages/ContractorDashboard'
import { InspectorDashboard } from '@/pages/InspectorDashboard'
import { ProjectDetail } from '@/pages/ProjectDetail'
import type { Role } from '@/types'

const roleDashboardPath: Record<Role, string> = {
  employer: '/dashboard/employer',
  contractor: '/dashboard/contractor',
  inspector: '/dashboard/inspector',
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

function RedirectToUserDashboard() {
  const { user } = useAuth()
  const path = user ? roleDashboardPath[user.role] : '/login'
  return <Navigate to={path} replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <ProjectsProvider>
              <DashboardLayout />
            </ProjectsProvider>
          </ProtectedRoute>
        }
      >
        <Route index element={<RedirectToUserDashboard />} />
        <Route path="dashboard/employer" element={<EmployerDashboard />} />
        <Route path="dashboard/contractor" element={<ContractorDashboard />} />
        <Route path="dashboard/inspector" element={<InspectorDashboard />} />
        <Route path="project/:id" element={<ProjectDetail />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

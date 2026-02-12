import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Role } from '@/types'

interface UserSession {
  role: Role
  name: string
}

interface AuthContextType {
  user: UserSession | null
  login: (role: Role, name: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null)

  const login = (role: Role, name: string) => {
    setUser({ role, name })
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

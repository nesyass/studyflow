'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export interface UserInfo {
  id: number
  username: string
  name: string
}

interface AuthContextType {
  user: UserInfo | null
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (username: string, name: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('studyflow-user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem('studyflow-user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (username: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setUser(data.user)
        localStorage.setItem('studyflow-user', JSON.stringify(data.user))
        return { success: true }
      } else {
        return { success: false, error: data.error || 'Terjadi kesalahan saat login' }
      }
    } catch (err) {
      return { success: false, error: 'Tidak dapat terhubung ke server' }
    }
  }

  const register = async (username: string, name: string, password: string) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, name, password }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setUser(data.user)
        localStorage.setItem('studyflow-user', JSON.stringify(data.user))
        return { success: true }
      } else {
        return { success: false, error: data.error || 'Terjadi kesalahan saat registrasi' }
      }
    } catch (err) {
      return { success: false, error: 'Tidak dapat terhubung ke server' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('studyflow-user')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

'use client'

import { motion } from 'framer-motion'
import { GraduationCap, LayoutDashboard, ListTodo, LogOut, User } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

interface NavbarProps {
  currentPage: string
  setCurrentPage: (page: 'landing' | 'auth' | 'dashboard' | 'tasks') => void
}

const links = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'Tasks', icon: ListTodo },
] as const

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    setCurrentPage('landing')
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav className="surface mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full px-3 pr-4 sm:px-4">
        {/* Logo */}
        <button
          onClick={() => setCurrentPage('dashboard')}
          className="group flex items-center gap-3 rounded-full pl-1 pr-3 transition-colors"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_color-mix(in_oklch,var(--primary)_80%,transparent)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
            <GraduationCap size={20} strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            StudyFlow
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Nav pills */}
          <div className="flex items-center gap-1 rounded-full border border-border/60 bg-background/50 p-1">
            {links.map(({ id, label, icon: Icon }) => {
              const active = currentPage === id
              return (
                <button
                  key={id}
                  onClick={() => setCurrentPage(id)}
                  className="relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary shadow-[0_8px_20px_-8px_color-mix(in_oklch,var(--primary)_80%,transparent)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-2 transition-colors ${
                      active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon size={16} strokeWidth={2.2} />
                    <span className="hidden sm:inline">{label}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* User info & Logout */}
          {user && (
            <div className="flex items-center gap-2 border-l border-border/60 pl-2 sm:gap-3 sm:pl-4">
              {/* User Avatar Circle */}
              <div 
                className="hidden h-9 w-9 items-center justify-center rounded-full bg-secondary font-display text-xs font-semibold text-secondary-foreground sm:flex"
                title={user.name}
              >
                {getInitials(user.name)}
              </div>
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                title="Keluar (Logout)"
              >
                <LogOut size={16} strokeWidth={2.2} />
              </button>
            </div>
          )}
        </div>
      </nav>
    </motion.header>
  )
}

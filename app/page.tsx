'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { TaskProvider } from '@/context/TaskContext'
import AmbientBackground from '@/components/AmbientBackground'
import Navbar from '@/components/Navbar'
import LandingPage from '@/components/LandingPage'
import Dashboard from '@/components/Dashboard'
import TasksView from '@/components/TasksView'
import Auth from '@/components/Auth'

type Page = 'landing' | 'auth' | 'dashboard' | 'tasks'

export default function Page() {
  return (
    <AuthProvider>
      <TaskProvider>
        <MainApp />
      </TaskProvider>
    </AuthProvider>
  )
}

function MainApp() {
  const [currentPage, setCurrentPage] = useState<Page>('landing')
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && user && (currentPage === 'landing' || currentPage === 'auth')) {
      setCurrentPage('dashboard')
    }
  }, [user, currentPage, isLoading])

  // Prevent flicker during load
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <>
      <AmbientBackground />
      <main className="relative min-h-screen">
        {currentPage !== 'landing' && currentPage !== 'auth' && (
          <Navbar
            currentPage={currentPage}
            setCurrentPage={(p) => setCurrentPage(p)}
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'landing' && (
              <LandingPage onGetStarted={() => setCurrentPage(user ? 'dashboard' : 'auth')} />
            )}
            {currentPage === 'auth' && (
              <Auth setCurrentPage={(p) => setCurrentPage(p)} />
            )}
            {currentPage === 'dashboard' && (
              <Dashboard setCurrentPage={(p) => setCurrentPage(p)} />
            )}
            {currentPage === 'tasks' && <TasksView />}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  )
}

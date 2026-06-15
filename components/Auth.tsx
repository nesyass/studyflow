'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Lock, User, Sparkles, ArrowLeft, Loader2, Mail } from 'lucide-react'
import { Reveal } from './motion'

interface AuthProps {
  setCurrentPage: (page: 'landing' | 'auth' | 'dashboard' | 'tasks') => void
}

export default function Auth({ setCurrentPage }: AuthProps) {
  const { login, register } = useAuth()
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleTabChange = (tab: 'login' | 'register') => {
    setActiveTab(tab)
    setError(null)
    setUsername('')
    setName('')
    setPassword('')
    setConfirmPassword('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!username.trim() || !password) {
      setError('Harap isi semua kolom')
      return
    }

    if (activeTab === 'register') {
      if (!name.trim()) {
        setError('Harap isi nama lengkap Anda')
        return
      }
      if (password.length < 6) {
        setError('Password minimal harus 6 karakter')
        return
      }
      if (password !== confirmPassword) {
        setError('Konfirmasi password tidak cocok')
        return
      }
    }

    setLoading(true)
    try {
      if (activeTab === 'login') {
        const res = await login(username, password)
        if (res.success) {
          setCurrentPage('dashboard')
        } else {
          setError(res.error || 'Login gagal')
        }
      } else {
        const res = await register(username, name, password)
        if (res.success) {
          setCurrentPage('dashboard')
        } else {
          setError(res.error || 'Registrasi gagal')
        }
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-20">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_22%,transparent),transparent_70%)] blur-3xl animate-aurora" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--accent)_30%,transparent),transparent_70%)] blur-3xl animate-aurora" style={{ animationDelay: '-6s' }} />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Back Button */}
        <Reveal className="mb-6">
          <button
            onClick={() => setCurrentPage('landing')}
            className="group flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-1" />
            Kembali ke Beranda
          </button>
        </Reveal>

        {/* Auth Card */}
        <Reveal delay={0.05} className="surface relative overflow-hidden p-8 sm:p-10">
          {/* Glowing Ambient Highlight */}
          <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_70%)] blur-xl" />

          {/* Logo & Header */}
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_color-mix(in_oklch,var(--primary)_80%,transparent)]">
              <GraduationCap size={24} strokeWidth={2.2} />
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              {activeTab === 'login' ? 'Selamat datang kembali' : 'Mulai perjalananmu'}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {activeTab === 'login' 
                ? 'Masuk untuk mengatur jadwal belajarmu hari ini' 
                : 'Buat akun StudyFlow-mu dalam hitungan detik'}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="mb-6 flex rounded-full border border-border/60 bg-background/50 p-1">
            <button
              onClick={() => handleTabChange('login')}
              className={`relative flex-1 rounded-full py-2 text-xs font-semibold transition-colors duration-200 ${
                activeTab === 'login' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {activeTab === 'login' && (
                <motion.span
                  layoutId="active-auth-tab"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">Sign In</span>
            </button>
            <button
              onClick={() => handleTabChange('register')}
              className={`relative flex-1 rounded-full py-2 text-xs font-semibold transition-colors duration-200 ${
                activeTab === 'register' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {activeTab === 'register' && (
                <motion.span
                  layoutId="active-auth-tab"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">Daftar Akun</span>
            </button>
          </div>

          {/* Error Message */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-center text-xs font-semibold text-destructive"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === 'register' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <Sparkles size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama lengkap Anda"
                    className="input-field pl-10.5"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">
                Username
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="input-field pl-10.5"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="input-field pl-10.5"
                />
              </div>
            </div>

            {activeTab === 'register' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-1">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi password"
                    className="input-field pl-10.5"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-6 py-3.5 text-sm font-semibold flex items-center justify-center"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : activeTab === 'login' ? (
                'Masuk Sekarang'
              ) : (
                'Buat Akun'
              )}
            </button>
          </form>

          {/* Toggle Footer Link */}
          <div className="mt-6 text-center text-xs text-muted-foreground">
            {activeTab === 'login' ? (
              <p>
                Belum punya akun?{' '}
                <button
                  onClick={() => handleTabChange('register')}
                  className="font-semibold text-primary hover:underline"
                >
                  Daftar di sini
                </button>
              </p>
            ) : (
              <p>
                Sudah memiliki akun?{' '}
                <button
                  onClick={() => handleTabChange('login')}
                  className="font-semibold text-primary hover:underline"
                >
                  Masuk di sini
                </button>
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  )
}

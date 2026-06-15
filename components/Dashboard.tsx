'use client'

import { useTasks } from '@/context/TaskContext'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import {
  Plus,
  ListTodo,
  CheckCircle2,
  Loader,
  CircleDashed,
  AlertTriangle,
  Target,
  Sparkles,
  Pin,
  CalendarClock,
  Flame,
  Trophy,
  ArrowLeft,
} from 'lucide-react'
import SummaryCard from './SummaryCard'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import ProgressBar from './ProgressBar'
import { Reveal } from './motion'

interface DashboardProps {
  setCurrentPage: (page: 'landing' | 'auth' | 'dashboard' | 'tasks') => void
}

export default function Dashboard({ setCurrentPage }: DashboardProps) {
  const { tasks, completedCount, totalCount, addTask } = useTasks()
  const { user } = useAuth()
  const [showAddForm, setShowAddForm] = useState(false)

  const today = new Date().toISOString().split('T')[0]
  const todaysTasks = tasks.filter((t) => t.workDate === today && t.status !== 'Done')
  const upcomingDeadlines = tasks
    .filter((t) => t.deadline >= today && t.status !== 'Done')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 4)

  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length
  const pendingCount = tasks.filter((t) => t.status === 'To Do').length
  const overdueTasks = tasks.filter((t) => t.deadline < today && t.status !== 'Done')
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  })()

  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-10">
      {/* Greeting */}
      <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {greeting}, {user?.name || 'User'}
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s make today <span className="italic text-primary">count</span>.
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Here&apos;s a calm overview of everything ahead. You&apos;ve got this.
          </p>
        </div>
      </Reveal>

      {/* Summary cards */}
      <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <SummaryCard label="Total" value={totalCount} icon={ListTodo} tone="primary" index={0} />
        <SummaryCard
          label="Completed"
          value={completedCount}
          icon={CheckCircle2}
          tone="success"
          index={1}
        />
        <SummaryCard
          label="In Progress"
          value={inProgressCount}
          icon={Loader}
          tone="info"
          index={2}
        />
        <SummaryCard
          label="Pending"
          value={pendingCount}
          icon={CircleDashed}
          tone="warning"
          index={3}
        />
        <SummaryCard
          label="Overdue"
          value={overdueTasks.length}
          icon={AlertTriangle}
          tone="danger"
          index={4}
        />
      </div>

      {/* Progress hero */}
      <Reveal className="mb-10">
        <div className="surface relative overflow-hidden p-8 sm:p-10">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_22%,transparent),transparent_70%)] blur-2xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Overall progress
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold">You&apos;re doing amazing</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {completedCount} of {totalCount} tasks completed
              </p>
            </div>
            <ProgressRing percent={progressPercent} />
          </div>
          <div className="relative mt-8">
            <ProgressBar percentage={progressPercent} />
          </div>
        </div>
      </Reveal>

      {/* Today + Deadlines */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's mission */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-display flex items-center gap-2 text-2xl font-semibold">
                <Target size={22} className="text-primary" />
                Today&apos;s mission
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">Focus on what matters now</p>
            </div>
            <button onClick={() => setShowAddForm(true)} className="btn-primary px-5 py-2.5">
              <Plus size={18} />
              <span className="hidden sm:inline">Add task</span>
            </button>
          </div>

          {todaysTasks.length > 0 ? (
            <div className="space-y-3">
              <AnimatePresence>
                {todaysTasks.map((task) => (
                  <TaskCard key={task.id} task={task} onNavigate={() => setCurrentPage('tasks')} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <EmptyState
              icon={Sparkles}
              title="All clear for today!"
              text="No tasks scheduled. Enjoy a well-earned breather."
            />
          )}
        </div>

        {/* Deadlines + tip */}
        <div className="space-y-6">
          <div>
            <h2 className="font-display mb-6 flex items-center gap-2 text-2xl font-semibold">
              <CalendarClock size={22} className="text-primary" />
              Deadlines
            </h2>
            {upcomingDeadlines.length > 0 ? (
              <div className="space-y-3">
                {upcomingDeadlines.map((task, i) => (
                  <motion.button
                    key={task.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                    onClick={() => setCurrentPage('tasks')}
                    className="surface hover-lift flex w-full items-center gap-3 p-4 text-left"
                  >
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Pin size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{task.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(task.deadline).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <EmptyState icon={CheckCircle2} title="All caught up" text="No upcoming deadlines." />
            )}
          </div>
        </div>
      </div>

      {/* Fun stats */}
      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        <StatCard
          icon={Flame}
          tone="primary"
          title="Productivity streak"
          value={completedCount > 0 ? `${completedCount} done` : 'Just starting'}
          note="Keep the momentum going"
        />
        <StatCard
          icon={Target}
          tone="info"
          title="Focus today"
          value={`${todaysTasks.length} tasks`}
          note="Scheduled for now"
        />
        <StatCard
          icon={Trophy}
          tone="success"
          title="Next milestone"
          value={`${Math.max(0, totalCount - completedCount)} to go`}
          note="You're closing in"
        />
      </div>

      {/* Add modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddForm(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-md"
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
              <TaskForm
                onClose={() => setShowAddForm(false)}
                onSubmit={(task) => {
                  addTask(task)
                  setShowAddForm(false)
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ProgressRing({ percent }: { percent: number }) {
  const r = 42
  const c = 2 * Math.PI * r
  return (
    <div className="relative h-28 w-28 flex-shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} className="fill-none stroke-secondary" strokeWidth="9" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          className="fill-none stroke-primary"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * percent) / 100 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-2xl font-semibold text-foreground">{percent}%</span>
      </div>
    </div>
  )
}

function EmptyState({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>
  title: string
  text: string
}) {
  return (
    <div className="surface flex flex-col items-center px-6 py-12 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
        <Icon size={26} />
      </span>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  )
}

const statTone: Record<string, string> = {
  primary: 'bg-[color-mix(in_oklch,var(--primary)_14%,var(--card))] text-primary',
  info: 'bg-[color-mix(in_oklch,var(--accent)_26%,var(--card))] text-accent-foreground',
  success: 'bg-[color-mix(in_oklch,var(--success)_16%,var(--card))] text-success',
}

function StatCard({
  icon: Icon,
  tone,
  title,
  value,
  note,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>
  tone: 'primary' | 'info' | 'success'
  title: string
  value: string
  note: string
}) {
  return (
    <Reveal>
      <div className="surface hover-lift group h-full p-6">
        <span
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${statTone[tone]} transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon size={22} />
        </span>
        <h3 className="text-sm font-semibold text-muted-foreground">{title}</h3>
        <p className="font-display mt-1 text-2xl font-semibold">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
      </div>
    </Reveal>
  )
}

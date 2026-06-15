'use client'

import { useTasks } from '@/context/TaskContext'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Search, SlidersHorizontal, Inbox, X } from 'lucide-react'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import { Reveal } from './motion'

const statusFilters = ['All', 'To Do', 'In Progress', 'Done'] as const
const priorityFilters = ['All', 'High', 'Medium', 'Low'] as const

export default function TasksView() {
  const { tasks, addTask } = useTasks()
  const [showAddForm, setShowAddForm] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<(typeof statusFilters)[number]>('All')
  const [priorityFilter, setPriorityFilter] = useState<(typeof priorityFilters)[number]>('All')

  const filtered = useMemo(() => {
    return tasks
      .filter((t) => (statusFilter === 'All' ? true : t.status === statusFilter))
      .filter((t) => (priorityFilter === 'All' ? true : t.priority === priorityFilter))
      .filter((t) => {
        if (!search.trim()) return true
        const q = search.toLowerCase()
        return (
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
  }, [tasks, statusFilter, priorityFilter, search])

  const hasActiveFilters = statusFilter !== 'All' || priorityFilter !== 'All' || search.trim()

  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-10">
      {/* Header */}
      <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Your workspace
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            All tasks
          </h1>
          <p className="mt-2 text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? 'task' : 'tasks'}
            {hasActiveFilters ? ' matching your filters' : ' in total'}
          </p>
        </div>
        <button onClick={() => setShowAddForm(true)} className="btn-primary self-start px-6 py-3">
          <Plus size={18} />
          New task
        </button>
      </Reveal>

      {/* Controls */}
      <Reveal delay={0.05} className="surface mb-8 flex flex-col gap-4 p-4 sm:p-5">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks, categories..."
            className="input-field pl-11"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Filter rows */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <SlidersHorizontal size={15} />
            Status
            <FilterPills
              options={statusFilters}
              value={statusFilter}
              onChange={(v) => setStatusFilter(v as (typeof statusFilters)[number])}
            />
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            Priority
            <FilterPills
              options={priorityFilters}
              value={priorityFilter}
              onChange={(v) => setPriorityFilter(v as (typeof priorityFilters)[number])}
            />
          </div>
        </div>
      </Reveal>

      {/* List */}
      {filtered.length > 0 ? (
        <motion.div layout className="grid gap-4 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface flex flex-col items-center px-6 py-20 text-center"
        >
          <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Inbox size={30} />
          </span>
          <h3 className="font-display text-xl font-semibold">No tasks found</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {hasActiveFilters
              ? 'Try adjusting your filters or search to see more tasks.'
              : 'Create your first task to get your study plan rolling.'}
          </p>
          <button onClick={() => setShowAddForm(true)} className="btn-primary mt-6 px-6 py-3">
            <Plus size={18} />
            Add a task
          </button>
        </motion.div>
      )}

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

function FilterPills({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const active = value === opt
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
              active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`pill-${options.join()}`}
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{opt}</span>
          </button>
        )
      })}
    </div>
  )
}

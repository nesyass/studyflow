'use client'

import { Task, useTasks } from '@/context/TaskContext'
import {
  Trash2,
  Pencil,
  Check,
  CalendarDays,
  Flag,
  AlarmClock,
  Tag,
  AlertTriangle,
} from 'lucide-react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TaskForm from './TaskForm'

interface TaskCardProps {
  task: Task
  onNavigate?: () => void
}

const priorityStyle: Record<Task['priority'], { spine: string; chip: string }> = {
  High: {
    spine: 'bg-destructive',
    chip: 'bg-[color-mix(in_oklch,var(--destructive)_14%,var(--card))] text-destructive',
  },
  Medium: {
    spine: 'bg-warning',
    chip: 'bg-[color-mix(in_oklch,var(--warning)_28%,var(--card))] text-warning-foreground',
  },
  Low: {
    spine: 'bg-success',
    chip: 'bg-[color-mix(in_oklch,var(--success)_16%,var(--card))] text-success',
  },
}

const statusChip: Record<Task['status'], string> = {
  'To Do': 'bg-secondary text-secondary-foreground',
  'In Progress': 'bg-[color-mix(in_oklch,var(--accent)_30%,var(--card))] text-accent-foreground',
  Done: 'bg-[color-mix(in_oklch,var(--success)_16%,var(--card))] text-success',
}

function fmt(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function TaskCard({ task }: TaskCardProps) {
  const { updateTask, deleteTask } = useTasks()
  const [showEditForm, setShowEditForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const today = new Date().toISOString().split('T')[0]
  const daysLeft = Math.ceil(
    (new Date(task.deadline).getTime() - new Date(today).getTime()) / (1000 * 60 * 60 * 24),
  )
  const isDone = task.status === 'Done'
  const isOverdue = task.deadline < today && !isDone
  const isDueToday = task.deadline === today && !isDone

  const ps = priorityStyle[task.priority]

  const toggleDone = () =>
    updateTask(task.id, { ...task, status: isDone ? 'In Progress' : 'Done' })

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="surface hover-lift group relative overflow-hidden p-5 pl-6"
      >
        {/* priority spine */}
        <span className={`absolute left-0 top-0 h-full w-1.5 ${ps.spine}`} />

        <div className="flex items-start gap-4">
          {/* checkbox */}
          <button
            onClick={toggleDone}
            aria-label={isDone ? 'Mark as not done' : 'Mark as done'}
            className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
              isDone
                ? 'border-success bg-success text-success-foreground'
                : 'border-border text-transparent hover:border-primary hover:text-primary/40'
            }`}
          >
            <Check size={16} strokeWidth={3} className={isDone ? 'animate-pop-check' : ''} />
          </button>

          {/* content */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3
                  className={`font-display text-base font-semibold transition-colors ${
                    isDone ? 'text-muted-foreground line-through' : 'text-foreground'
                  }`}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {task.description}
                  </p>
                )}
              </div>

              {/* actions */}
              <div className="flex flex-shrink-0 gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <button
                  onClick={() => setShowEditForm(true)}
                  aria-label="Edit task"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  aria-label="Delete task"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-[color-mix(in_oklch,var(--destructive)_14%,transparent)] hover:text-destructive"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            {/* meta chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="badge bg-secondary text-secondary-foreground">
                <Tag size={12} />
                {task.category}
              </span>
              <span className={`badge ${ps.chip}`}>
                <Flag size={12} />
                {task.priority}
              </span>
              <span className={`badge ${statusChip[task.status]}`}>{task.status}</span>
            </div>

            {/* dates */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={14} className="text-muted-foreground/70" />
                Work {fmt(task.workDate)}
              </span>
              <span className="flex items-center gap-1.5">
                <AlarmClock size={14} className="text-muted-foreground/70" />
                Due {fmt(task.deadline)}
              </span>
              {isOverdue && (
                <span className="flex items-center gap-1.5 font-semibold text-destructive">
                  <AlertTriangle size={14} />
                  {Math.abs(daysLeft)}d overdue
                </span>
              )}
              {isDueToday && (
                <span className="font-semibold text-warning-foreground">Due today</span>
              )}
              {!isOverdue && !isDueToday && !isDone && daysLeft > 0 && (
                <span>{daysLeft}d left</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edit modal */}
      <AnimatePresence>
        {showEditForm && (
          <Modal onClose={() => setShowEditForm(false)}>
            <TaskForm
              initialTask={task}
              onClose={() => setShowEditForm(false)}
              onSubmit={(updatedTask) => {
                updateTask(task.id, updatedTask)
                setShowEditForm(false)
              }}
              isEditing
            />
          </Modal>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <Modal onClose={() => setShowDeleteConfirm(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="surface w-full max-w-sm p-7"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--destructive)_14%,var(--card))] text-destructive">
                <Trash2 size={22} />
              </span>
              <h3 className="font-display text-xl font-semibold">Delete this task?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{task.title}&rdquo; will be permanently removed. This action cannot be undone.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    deleteTask(task.id)
                    setShowDeleteConfirm(false)
                  }}
                  className="flex-1 rounded-full bg-destructive px-6 py-3 text-sm font-semibold text-destructive-foreground transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  )
}

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-md"
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
        {children}
      </div>
    </motion.div>
  )
}

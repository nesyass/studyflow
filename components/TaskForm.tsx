'use client'

import { Task } from '@/context/TaskContext'
import { X, CalendarDays, AlarmClock, Type, AlignLeft, Tag } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface TaskFormProps {
  initialTask?: Task
  onClose: () => void
  onSubmit: (task: Omit<Task, 'id' | 'createdAt'>) => void
  isEditing?: boolean
}

const priorities = ['Low', 'Medium', 'High'] as const
const statuses = ['To Do', 'In Progress', 'Done'] as const

export default function TaskForm({ initialTask, onClose, onSubmit, isEditing }: TaskFormProps) {
  const [formData, setFormData] = useState({
    title: initialTask?.title || '',
    description: initialTask?.description || '',
    category: initialTask?.category || '',
    workDate: initialTask?.workDate || new Date().toISOString().split('T')[0],
    deadline: initialTask?.deadline || new Date().toISOString().split('T')[0],
    priority: initialTask?.priority || ('Medium' as const),
    status: initialTask?.status || ('To Do' as const),
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!formData.title.trim()) e.title = 'Title is required'
    if (!formData.description.trim()) e.description = 'Description is required'
    if (!formData.category.trim()) e.category = 'Category is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...formData })
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="surface max-h-[90vh] w-full overflow-y-auto rounded-[1.75rem]"
    >
      {/* header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/70 bg-card/80 px-6 py-5 backdrop-blur-xl">
        <h2 className="font-display text-2xl font-semibold">
          {isEditing ? 'Edit task' : 'New task'}
        </h2>
        <button
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 p-6">
        {/* Title */}
        <Field label="Task title" icon={Type} error={errors.title} required>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Revisi Paper Conference"
            className={`input-field ${errors.title ? 'border-destructive' : ''}`}
          />
        </Field>

        {/* Description */}
        <Field label="Description" icon={AlignLeft} error={errors.description} required>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Add a few helpful details..."
            rows={3}
            className={`input-field resize-none ${errors.description ? 'border-destructive' : ''}`}
          />
        </Field>

        {/* Category */}
        <Field label="Category" icon={Tag} error={errors.category} required>
          <input
            type="text"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="e.g., Tugas Akhir, Tugas Kuliah"
            className={`input-field ${errors.category ? 'border-destructive' : ''}`}
          />
        </Field>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Work date" icon={CalendarDays}>
            <input
              type="date"
              value={formData.workDate}
              onChange={(e) => setFormData({ ...formData, workDate: e.target.value })}
              className="input-field"
            />
          </Field>
          <Field label="Deadline" icon={AlarmClock}>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="input-field"
            />
          </Field>
        </div>

        {/* Priority */}
        <div>
          <p className="mb-2 text-sm font-semibold">Priority</p>
          <div className="grid grid-cols-3 gap-2">
            {priorities.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFormData({ ...formData, priority: p })}
                className={`rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 ${
                  formData.priority === p
                    ? 'bg-primary text-primary-foreground shadow-[0_8px_18px_-8px_color-mix(in_oklch,var(--primary)_80%,transparent)]'
                    : 'border border-border bg-card text-muted-foreground hover:border-primary/40'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Status */}
        <div>
          <p className="mb-2 text-sm font-semibold">Status</p>
          <div className="grid grid-cols-3 gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFormData({ ...formData, status: s })}
                className={`rounded-xl py-2.5 text-xs font-semibold transition-all duration-200 ${
                  formData.status === s
                    ? 'bg-primary text-primary-foreground shadow-[0_8px_18px_-8px_color-mix(in_oklch,var(--primary)_80%,transparent)]'
                    : 'border border-border bg-card text-muted-foreground hover:border-primary/40'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" className="btn-primary flex-1">
            {isEditing ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}

function Field({
  label,
  icon: Icon,
  error,
  required,
  children,
}: {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
        <Icon size={14} className="text-muted-foreground" />
        {label}
        {required && <span className="text-primary">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p>}
    </div>
  )
}

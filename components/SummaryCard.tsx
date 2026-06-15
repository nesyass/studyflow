'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import type { LucideIcon } from 'lucide-react'

export type SummaryTone = 'primary' | 'success' | 'info' | 'warning' | 'danger'

const toneMap: Record<SummaryTone, { ring: string; icon: string; chip: string }> = {
  primary: {
    ring: 'bg-[color-mix(in_oklch,var(--primary)_14%,var(--card))]',
    icon: 'text-primary',
    chip: 'bg-primary',
  },
  success: {
    ring: 'bg-[color-mix(in_oklch,var(--success)_16%,var(--card))]',
    icon: 'text-success',
    chip: 'bg-success',
  },
  info: {
    ring: 'bg-[color-mix(in_oklch,var(--accent)_24%,var(--card))]',
    icon: 'text-accent-foreground',
    chip: 'bg-accent',
  },
  warning: {
    ring: 'bg-[color-mix(in_oklch,var(--warning)_24%,var(--card))]',
    icon: 'text-warning-foreground',
    chip: 'bg-warning',
  },
  danger: {
    ring: 'bg-[color-mix(in_oklch,var(--destructive)_14%,var(--card))]',
    icon: 'text-destructive',
    chip: 'bg-destructive',
  },
}

interface SummaryCardProps {
  label: string
  value: number
  icon: LucideIcon
  tone: SummaryTone
  index?: number
}

function CountUp({ value }: { value: number }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    const controls = animate(count, value, { duration: 0.9, ease: [0.16, 1, 0.3, 1] })
    return controls.stop
  }, [value, count])

  return <motion.span>{rounded}</motion.span>
}

export default function SummaryCard({ label, value, icon: Icon, tone, index = 0 }: SummaryCardProps) {
  const t = toneMap[tone]
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 }}
      className="surface hover-lift group relative overflow-hidden p-5"
    >
      <span className={`absolute right-0 top-0 h-1 w-full ${t.chip} opacity-70`} />
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${t.ring} ${t.icon} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon size={20} strokeWidth={2.1} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-display mt-1 text-4xl font-semibold tabular-nums text-foreground">
        <CountUp value={value} />
      </p>
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'

interface ProgressBarProps {
  percentage: number
}

export default function ProgressBar({ percentage }: ProgressBarProps) {
  return (
    <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full rounded-full bg-gradient-to-r from-[color-mix(in_oklch,var(--primary)_82%,white)] to-primary"
      >
        {/* moving sheen */}
        <span className="absolute inset-0 animate-marquee bg-[linear-gradient(110deg,transparent,color-mix(in_oklch,white_55%,transparent),transparent)] bg-[length:200%_100%]" />
      </motion.div>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarCheck,
  TrendingUp,
  Sparkles,
  Clock,
  CheckCircle2,
  Star,
  GraduationCap,
} from 'lucide-react'
import { Reveal, StaggerGroup, StaggerItem } from './motion'

interface LandingPageProps {
  onGetStarted: () => void
}

const features = [
  {
    icon: CalendarCheck,
    title: 'Work Date vs Deadline',
    description:
      'Schedule when you will actually sit down to work — separate from when a task is truly due.',
  },
  {
    icon: TrendingUp,
    title: 'Track Your Progress',
    description:
      'Watch productivity unfold with real-time completion rates and gentle, motivating insights.',
  },
  {
    icon: Sparkles,
    title: 'Stay Effortlessly Organized',
    description:
      'Priorities, categories and deadlines, arranged into one calm, beautiful workspace.',
  },
  {
    icon: Clock,
    title: 'Never Miss a Deadline',
    description:
      'Overdue and upcoming tasks surface instantly, so nothing important slips away.',
  },
]

const marquee = [
  'Tugas Akhir',
  'Quizzes',
  'Group Projects',
  'Reading List',
  'Internship',
  'Lab Reports',
  'Presentations',
  'Revisions',
]

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Top navigation */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6"
      >
        <div className="surface mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full px-4 pr-3 sm:pr-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_color-mix(in_oklch,var(--primary)_80%,transparent)]">
              <GraduationCap size={20} strokeWidth={2.2} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">StudyFlow</span>
          </div>
          <button onClick={onGetStarted} className="btn-primary px-5 py-2.5">
            Get Started
            <ArrowRight size={16} />
          </button>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-36 sm:pt-44">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary">
              <span className="h-full w-full animate-ping rounded-full bg-primary" />
            </span>
            An aesthetic study planner
          </motion.div>

          <h1 className="font-display text-balance text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="block"
            >
              Where focus
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
              className="block italic text-primary"
            >
              meets calm.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
            className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            The study planner that turns scattered deadlines into a serene, intentional rhythm.
            Plan it, track it, and master every goal you set.
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
             className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
           >
             <button onClick={onGetStarted} className="btn-primary px-8 py-3.5 text-base">
               Start planning free
               <ArrowRight size={18} />
             </button>
           </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} className="fill-accent text-accent" />
              ))}
            </span>
            Loved by 12,000+ ambitious students
          </motion.div>
        </div>

        {/* Floating app preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="mx-auto mt-20 max-w-4xl"
          style={{ perspective: 1200 }}
        >
          <AppPreview />
        </motion.div>
      </section>

      {/* Marquee */}
      <section className="relative overflow-hidden border-y border-border/70 bg-card/40 py-5">
        <div className="flex w-max animate-marquee gap-4">
          {[...marquee, ...marquee].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-muted-foreground"
            >
              <CheckCircle2 size={15} className="text-primary" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Everything you need
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Designed for the way students{' '}
              <span className="italic text-primary">actually</span> work.
            </h2>
          </Reveal>

          <StaggerGroup className="grid gap-5 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="surface hover-lift group h-full p-8">
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon size={26} strokeWidth={2} />
                  </span>
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <Reveal className="mx-auto max-w-4xl">
          <div className="surface relative overflow-hidden rounded-[2rem] px-8 py-16 text-center sm:px-16">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_30%,transparent),transparent_70%)] blur-2xl" />
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--accent)_45%,transparent),transparent_70%)] blur-2xl" />
            <div className="relative">
              <h2 className="font-display text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Begin your calmest semester yet.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
                Join thousands of students who trade chaos for clarity with StudyFlow.
              </p>
              <button
                onClick={onGetStarted}
                className="btn-primary mx-auto mt-9 px-9 py-4 text-base"
              >
                Get started — it&apos;s free
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/70 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <GraduationCap size={16} strokeWidth={2.2} />
            </span>
            <span className="font-display font-semibold text-foreground">StudyFlow</span>
          </div>
          <p>Designed by students, for students. Build better study habits.</p>
        </div>
      </footer>
    </div>
  )
}

/* Stylized in-browser preview of the planner */
function AppPreview() {
  const rows = [
    { title: 'Revisi Paper Conference', tag: 'Tugas Akhir', done: false, accent: 'primary' },
    { title: 'Kerjakan Laporan VA', tag: 'Tugas Kuliah', done: false, accent: 'accent' },
    { title: 'Baca Chapter 5 Database', tag: 'Tugas Kuliah', done: true, accent: 'success' },
  ]
  return (
    <div className="surface overflow-hidden rounded-[1.75rem] p-2">
      {/* window bar */}
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-destructive/70" />
        <span className="h-3 w-3 rounded-full bg-warning" />
        <span className="h-3 w-3 rounded-full bg-success/80" />
        <span className="ml-3 rounded-md bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
          studyflow.app/dashboard
        </span>
      </div>

      <div className="grid gap-4 rounded-[1.4rem] bg-background/60 p-5 sm:grid-cols-3">
        {/* progress card */}
        <div className="surface-flat col-span-1 flex flex-col justify-between p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Overall progress
            </p>
            <p className="font-display mt-2 text-5xl font-semibold text-primary">68%</p>
          </div>
          <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '68%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        </div>

        {/* task list */}
        <div className="col-span-2 space-y-3">
          {rows.map((row, i) => (
            <motion.div
              key={row.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 + i * 0.12 }}
              className="surface-flat flex items-center gap-3 p-4"
            >
              <span
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                  row.done
                    ? 'border-success bg-success text-success-foreground'
                    : 'border-border text-transparent'
                }`}
              >
                <CheckCircle2 size={14} />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-sm font-semibold ${
                    row.done ? 'text-muted-foreground line-through' : 'text-foreground'
                  }`}
                >
                  {row.title}
                </p>
              </div>
              <span className="badge bg-secondary text-secondary-foreground">{row.tag}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

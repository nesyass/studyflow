'use client'

/* Soft, warm ambient backdrop with floating aurora blobs + a subtle dotted grain.
   Kept fixed and behind all content for a cohesive atmosphere across pages. */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,color-mix(in_oklch,var(--accent)_22%,transparent),transparent_55%)]" />

      {/* aurora blobs */}
      <div className="animate-aurora absolute -left-32 top-[-10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_30%,transparent),transparent_65%)] blur-3xl" />
      <div
        className="animate-aurora absolute -right-40 top-[20%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--accent)_38%,transparent),transparent_65%)] blur-3xl"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="animate-aurora absolute bottom-[-15%] left-1/3 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--secondary)_60%,transparent),transparent_65%)] blur-3xl"
        style={{ animationDelay: '-11s' }}
      />

      {/* fine grain dots */}
      <div className="grain-mask absolute inset-0 opacity-[0.5]" />
    </div>
  )
}

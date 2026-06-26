import { motion, Variants } from 'framer-motion'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

export default function Careers() {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
      <div className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Careers</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">Join the Savr experience.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          We’re seeking design-minded builders who love food, thoughtful interaction, and polished product experiences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">Open roles</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
            <li>Product Designer</li>
            <li>Frontend Engineer</li>
            <li>Content Strategist</li>
          </ul>
        </div>
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">What we value</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Empathy for the user, calm aesthetic detail, and a passion for making cooking feel more intuitive and joyful.
          </p>
        </div>
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">How to apply</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Share your portfolio and a note about what excites you most about building thoughtful food experiences.
          </p>
        </div>
      </div>
    </motion.div>
  )
}

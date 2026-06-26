import { motion, Variants } from 'framer-motion'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

export default function Contact() {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
      <div className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">Get in touch with Savr.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Share recipe ideas, feature requests, or any questions about saving and exporting recipes from the app.
        </p>
      </div>

      <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-950">Email</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">support@savr.app</p>
      </div>
    </motion.div>
  )
}

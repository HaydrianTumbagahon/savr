import { motion, Variants } from 'framer-motion'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

export default function Privacy() {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-10">
      <section className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu">
        <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">Privacy policy</p>
        <h1 className="mt-4 text-4xl font-semibold text-[var(--text)]">Your data stays safe with Savr.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--text-muted)]">
          We designed privacy to be simple and reassuring. Savr keeps recipe data on your device, avoids tracking, and never sells your information.
        </p>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6 rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-8 shadow-sm">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)]">What we collect</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Savr stores only the recipes you save locally and the theme preference you choose. We do not collect personal identifiers or build profiles.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)]">How it is stored</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Saved recipes are kept in your browser's local storage. This keeps your meal plans private to your device and available even offline.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)]">No sharing</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              We do not share your saved recipes with advertisers, analytics providers, or third parties. Your data stays with you.
            </p>
          </div>
        </div>

        <div className="space-y-6 rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-8 shadow-sm">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Cookies and tracking</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Savr does not use tracking cookies or analytics scripts. The experience is built to be calm, private, and free from unnecessary tracking.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Security reassurance</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Because your saved recipes remain stored locally, the biggest privacy protection is that your data never leaves your browser unless you choose to export it.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Your control</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              You can clear your saved recipes at any time. If you'd like a fresh experience, simply use the app controls to reset the list.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu">
        <h2 className="text-3xl font-semibold text-[var(--text)]">Quick privacy answers</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-[2rem] bg-[var(--surface-soft)] p-6">
            <p className="font-semibold text-[var(--text)]">Can others see my saved recipes?</p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">No. Saved recipes stay in your browser and are not shared with anyone else.</p>
          </div>
          <div className="rounded-[2rem] bg-[var(--surface-soft)] p-6">
            <p className="font-semibold text-[var(--text)]">Do you collect my name or email?</p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">No personal data is collected unless you enter it manually elsewhere in the app.</p>
          </div>
          <div className="rounded-[2rem] bg-[var(--surface-soft)] p-6">
            <p className="font-semibold text-[var(--text)]">Is the app tracking what I browse?</p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">No. The app does not track your browsing behavior or build a cross-site profile.</p>
          </div>
          <div className="rounded-[2rem] bg-[var(--surface-soft)] p-6">
            <p className="font-semibold text-[var(--text)]">Can I delete everything?</p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">Yes. Clear your saved recipes list any time to remove stored recipe data from your browser.</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

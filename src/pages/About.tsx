import { motion, Variants } from 'framer-motion'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

export default function About() {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-10">
      <section className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu">
        <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">About Savr</p>
        <h1 className="mt-4 text-4xl font-semibold text-[var(--text)]">A calm recipe experience for every home kitchen.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--text-muted)]">
          Savr is designed to bring joy, clarity, and usefulness to your cooking routine. We combine recipe discovery,
          saving, and export tools in a smooth interface so the food you love is always easy to find.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-8 shadow-sm">
          <h2 className="text-3xl font-semibold text-[var(--text)]">Why people choose Savr</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
            Whether you want a quick weeknight meal, a gentle brunch, or a fresh way to save your favorites, Savr is built
            to feel comfortable and dependable. The app helps you discover recipes by category, country, cost, and dietary mood.
          </p>
          <ul className="mt-8 space-y-4 text-sm leading-7 text-[var(--text-muted)]">
            <li className="rounded-[1.75rem] bg-[var(--card)] p-5 shadow-sm">
              <strong className="block text-[var(--text)]">Search anywhere</strong>
              Look up recipes by ingredient, country, or flavor without leaving the page.
            </li>
            <li className="rounded-[1.75rem] bg-[var(--card)] p-5 shadow-sm">
              <strong className="block text-[var(--text)]">Save instantly</strong>
              Keep the recipes you love in one place and access them offline when you need them.
            </li>
            <li className="rounded-[1.75rem] bg-[var(--card)] p-5 shadow-sm">
              <strong className="block text-[var(--text)]">Export with confidence</strong>
              Create PDFs for meal planning or share recipe cards without retyping ingredients.
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[var(--text)]">Built for calm kitchen flow</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              The interface is intentionally soft and focused so you can browse recipes without feeling overwhelmed.
              Everything from category browsing to saved recipes works smoothly on desktop and phone.
            </p>
          </div>
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[var(--text)]">Always on your device</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Saved recipes are kept locally, giving you fast access and private storage without unwanted tracking.
              The experience is designed to feel like a friendly kitchen companion.
            </p>
          </div>
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[var(--text)]">Friendly recipe discovery</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Discover meal ideas by category, country, or mood, then save the ones that fit your week. New recipes
              stay easy to explore thanks to calm layout and clear organization.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

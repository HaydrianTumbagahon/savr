import { motion, Variants } from 'framer-motion'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

export default function Support() {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-10">
      <section className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu">
        <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">Support</p>
        <h1 className="mt-4 text-4xl font-semibold text-[var(--text)]">Need help? We’re here to support you.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--text-muted)]">
          Find quick answers, troubleshooting guides, and simple fixes for the most common Savr questions.
          This page is designed to keep your cooking flow moving, even when the unexpected happens.
        </p>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-6 rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-8 shadow-sm">
          <h2 className="text-3xl font-semibold text-[var(--text)]">Troubleshooting</h2>
          <div className="space-y-5">
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-[var(--text)]">App appears blank after navigation</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                This is often due to a temporary route rendering issue. Refresh the page, then click the footer link again.
                If that does not work, clear the app cache or restart the browser.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-[var(--text)]">Saved recipes aren’t showing</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                Make sure you have actually saved recipes first. If they still don’t appear, try closing and reopening your browser,
                then return to the saved page.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-[var(--text)]">Export or download fails</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                Check your browser’s download permissions and avoid browser extensions that block file generation. A private window sometimes helps.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-[var(--text)]">Installation prompt didn’t appear</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                The install prompt only shows on supported browsers and after a short browsing session. If it still does not show,
                use your browser menu to add the app to your home screen manually.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6 rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-8 shadow-sm">
          <h2 className="text-3xl font-semibold text-[var(--text)]">FAQs</h2>
          <div className="space-y-5">
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <p className="font-semibold text-[var(--text)]">How do I save a recipe?</p>
              <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                Tap the heart icon or the save button on any recipe card. Your selected recipes then appear in the saved section.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <p className="font-semibold text-[var(--text)]">Where are saved recipes stored?</p>
              <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                Saved recipes are stored locally in your browser. They stay private to your device and are available offline.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <p className="font-semibold text-[var(--text)]">Why is the page content not reloading?</p>
              <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                If navigation seems stuck, refresh the app and try again. The site uses client-side routing, so the new page should load immediately.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[var(--card)] p-6 shadow-sm">
              <p className="font-semibold text-[var(--text)]">Can I use Savr while offline?</p>
              <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                Yes. Saved recipes are accessible offline, but browsing new recipes requires a connection.
              </p>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  )
}

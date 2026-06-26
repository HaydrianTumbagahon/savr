import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Heart, Menu, Moon, Newspaper, Search, SunMedium, Tag, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSearch } from '../hooks/useSearch'

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Vegan', 'Seafood', 'Comfort']

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const { query, setQuery, setCategory } = useSearch()
  const navigate = useNavigate()

  useEffect(() => {
    const legacyTheme = window.localStorage.getItem('savorly-theme')
    const storedTheme = window.localStorage.getItem('savr-theme') ?? legacyTheme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldUseDark = storedTheme === 'dark' || (!storedTheme && prefersDark)

    setDarkMode(shouldUseDark)
    document.documentElement.classList.toggle('dark', shouldUseDark)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    window.localStorage.setItem('savr-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-12 lg:px-16">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            onClick={() => {
              setQuery('')
              setCategory('')
              setOpen(false)
            }}
            className="inline-flex items-center gap-3 rounded-3xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-soft)]"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--card)] text-[var(--dark-2)]">S</span>
            avr
          </Link>
            <div className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 shadow-sm md:flex">
            <Search className="h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                navigate('/search')
              }}
              placeholder="Search recipes"
              className="w-56 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-muted)]"
            />
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative group">
            <button className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-4 py-2 text-sm font-semibold text-[var(--text)] shadow-sm transition hover:bg-[var(--surface-soft)]">
              <Tag className="h-4 w-4" />
              Categories
              <ChevronDown className="h-4 w-4" />
            </button>
            <div className="absolute right-0 top-full z-20 hidden w-56 rounded-3xl border border-[var(--border)] bg-[var(--card)]/95 p-3 shadow-lg shadow-slate-900/10 group-hover:block">
              {categories.map((category) => (
                <NavLink
                  key={category}
                  to={`/categories/${category}`}
                  onClick={() => setCategory(category)}
                  className="block rounded-2xl px-4 py-3 text-sm text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
                >
                  {category}
                </NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/news" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/90 px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]">
            <Newspaper className="h-4 w-4 text-[var(--text)]" />
            News
          </NavLink>
          <NavLink to="/saved" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)]/85 px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--accent-soft)]">
            <Heart className="h-4 w-4 text-rose-600" />
            Saved Recipes
          </NavLink>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] shadow-sm transition hover:bg-[var(--surface-soft)]"
          >
            {darkMode ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] shadow-sm transition hover:bg-[var(--surface-soft)] md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]/95 px-5 pb-5 shadow-xl shadow-[rgba(15,23,42,0.05)] md:hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3">
                <Search className="h-4 w-4 text-[var(--text-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    navigate('/search')
                  }}
                  placeholder="Search recipes"
                  className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-muted)]"
                />
              </div>
              <div className="space-y-3 rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)]/90 p-4">
                {categories.map((category) => (
                  <NavLink
                    key={category}
                    to={`/categories/${category}`}
                    onClick={() => {
                      setCategory(category)
                      setOpen(false)
                    }}
                    className="block rounded-2xl px-4 py-3 text-sm text-[var(--text)] transition hover:bg-[var(--surface)]"
                  >
                    {category}
                  </NavLink>
                ))}
              </div>
              <NavLink
                to="/news"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]/95"
              >
                <Newspaper className="h-4 w-4" />
                News
              </NavLink>
              <NavLink
                to="/saved"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--accent-soft)]/35 px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--accent-soft)]/60"
              >
                <Heart className="h-4 w-4 text-rose-600" />
                Saved Recipes
              </NavLink>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
              >
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

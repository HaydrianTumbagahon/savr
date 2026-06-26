import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Heart, Menu, Moon, Search, SunMedium, Tag, X } from 'lucide-react'

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert']

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('savorly-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldUseDark = storedTheme === 'dark' || (!storedTheme && prefersDark)

    setDarkMode(shouldUseDark)
    document.documentElement.classList.toggle('dark', shouldUseDark)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    window.localStorage.setItem('savorly-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/70 backdrop-blur-xl transition-colors duration-300 dark:bg-slate-950/80 dark:border-slate-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-12 lg:px-16">
        <div className="flex items-center gap-4">
          <Link to="/" className="inline-flex items-center gap-3 rounded-3xl bg-white/90 px-4 py-3 text-sm font-semibold text-slate-950 shadow-sm shadow-slate-900/5 transition hover:shadow-lg hover:shadow-slate-900/10 dark:bg-slate-900/90 dark:text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sage to-slate-800 text-white">S</span>
            Savorly
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 shadow-sm shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-950/70 md:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <input type="search" placeholder="Search recipes" className="w-56 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500" />
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative group">
            <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200">
              <Tag className="h-4 w-4" />
              Categories
              <ChevronDown className="h-4 w-4" />
            </button>
            <div className="pointer-events-none absolute right-0 top-full z-20 mt-3 hidden w-56 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-lg shadow-slate-900/10 group-hover:pointer-events-auto group-hover:block dark:border-slate-700 dark:bg-slate-950/90">
              {categories.map((category) => (
                <NavLink key={category} to="/categories" className="block rounded-2xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900/70">
                  {category}
                </NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/saved" className="inline-flex items-center gap-2 rounded-full bg-sage/10 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sage/20">
            <Heart className="h-4 w-4 text-rose-600" />
            Saved Recipes
          </NavLink>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200"
          >
            {darkMode ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200 md:hidden"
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
            className="overflow-hidden border-t border-slate-200 bg-white/95 px-5 pb-5 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/95 md:hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  placeholder="Search recipes"
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-200 dark:placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-3 rounded-[2rem] border border-slate-100 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/80">
                {categories.map((category) => (
                  <NavLink
                    key={category}
                    to="/categories"
                    className="block rounded-2xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {category}
                  </NavLink>
                ))}
              </div>
              <NavLink
                to="/saved"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-sage/10 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-sage/20"
              >
                <Heart className="h-4 w-4 text-rose-600" />
                Saved Recipes
              </NavLink>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200"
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

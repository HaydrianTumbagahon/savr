import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import { Search, ArrowRight } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import { recipes } from '../data/recipes'
import type { Recipe } from '../data/recipes'
import { useSavedRecipes } from '../hooks/useSavedRecipes'
import { useSearch } from '../hooks/useSearch'

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 16, when: 'beforeChildren', staggerChildren: 0.06 } },
  exit: { opacity: 0, y: -24, transition: { type: 'spring', stiffness: 80, damping: 16 } }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 18 } }
}

export default function SearchResults() {
  const navigate = useNavigate()
  const { query, setQuery, category, setCategory } = useSearch()
  const [searchLoading, setSearchLoading] = useState(false)
  const { isSaved, toggleSaved } = useSavedRecipes()

  const queryLower = query.toLowerCase().trim()
  const categoryLower = category.toLowerCase().trim()
  const searchActive = Boolean(queryLower || categoryLower)

  useEffect(() => {
    if (!searchActive) {
      setSearchLoading(false)
      return
    }
    setSearchLoading(true)
    const t = window.setTimeout(() => setSearchLoading(false), 180)
    return () => window.clearTimeout(t)
  }, [searchActive, queryLower, categoryLower])

  const filteredRecipes = useMemo(
    () =>
      recipes.filter((recipe) => {
        const matchesCategory = !categoryLower || recipe.tags.some((tag) => tag.toLowerCase() === categoryLower)
        const matchesQuery = !queryLower || [recipe.title, recipe.description, recipe.author, recipe.country, ...recipe.tags, ...recipe.ingredients]
          .join(' ')
          .toLowerCase()
          .includes(queryLower)
        return matchesCategory && matchesQuery
      }),
    [categoryLower, queryLower]
  )

  return (
    <AnimatePresence>
      <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
        <motion.section variants={itemVariants} className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-neu">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                }}
                placeholder="Search recipes, ingredients, countries..."
                className="w-full rounded-full border border-[var(--border)] bg-[var(--surface-soft)] py-3 pl-12 pr-4 text-sm text-[var(--text)] outline-none"
                autoFocus
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">Results</p>
              {searchLoading ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-3 py-1 text-[var(--text-muted)]">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent)]" />
                  Searching...
                </div>
              ) : null}
            </div>
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="space-y-6">
          {searchActive ? (
            filteredRecipes.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredRecipes.map((recipe: Recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                ))}
              </div>
            ) : (
              <div className="rounded-[2rem] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">No matching recipes found for “{query || category}”.</div>
            )
          ) : (
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-6 text-sm text-[var(--text-muted)]">Enter a search term above to find recipes, ingredients, countries, or desserts.</div>
          )}
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}

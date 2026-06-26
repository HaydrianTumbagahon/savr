import { useEffect, useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, Variants } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import { recipes } from '../data/recipes'
import { useSavedRecipes } from '../hooks/useSavedRecipes'
import { useSearch } from '../hooks/useSearch'

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Vegan', 'Seafood', 'Comfort']

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 16, when: 'beforeChildren', staggerChildren: 0.1 }
  },
  exit: { opacity: 0, y: -24, transition: { type: 'spring', stiffness: 80, damping: 16 } }
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 18 } }
}

export default function Categories() {
  const { category, setCategory } = useSearch()
  const { category: categoryParam } = useParams<{ category?: string }>()
  const navigate = useNavigate()
  const { isSaved, toggleSaved } = useSavedRecipes()

  useEffect(() => {
    if (categoryParam) {
      setCategory(categoryParam)
    } else {
      setCategory('')
    }
  }, [categoryParam, setCategory])

  const selectedCategory = categoryParam || category

  const selectedRecipes = useMemo(
    () =>
      selectedCategory
        ? recipes.filter(
            (recipe) =>
              recipe.tags.some((tag) => tag.toLowerCase() === selectedCategory.toLowerCase()) ||
              recipe.country.toLowerCase() === selectedCategory.toLowerCase()
          )
        : [],
    [selectedCategory]
  )

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
      <motion.div variants={cardVariants} className="rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-neu backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[var(--surface-soft)] text-[var(--accent)]">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Explore categories</p>
            <h2 className="text-3xl font-semibold text-[var(--text)]">Recipe collections by mood and season.</h2>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((item) => (
          <motion.button
            key={item}
            type="button"
            onClick={() => {
              setCategory(item)
              navigate(`/categories/${item}`)
            }}
            whileHover={{ y: -4 }}
            className={`rounded-[2rem] border p-6 text-left shadow-sm transition ${
              selectedCategory === item
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--dark-2)]'
                : 'border-[var(--border)] bg-[var(--surface-soft)] text-[var(--text)] hover:border-[var(--accent)]'
            }`}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">Category</p>
            <h3 className="mt-3 text-xl font-semibold">{item}</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">A curated set of recipes crafted for easy, premium everyday cooking.</p>
          </motion.button>
        ))}
      </div>

      {selectedCategory ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">Selected category</p>
              <h2 className="mt-3 text-3xl font-semibold text-[var(--text)]">{selectedCategory} recipes</h2>
            </div>
            <Link
              to="/"
              onClick={() => setCategory('')}
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-soft)]"
            >
              Clear filter
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {selectedRecipes.map((recipe) => (
              <motion.div key={recipe.id} variants={cardVariants} className="h-full">
                <RecipeCard recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-soft)] p-8 shadow-sm">
          <p className="text-sm leading-7 text-[var(--text-muted)]">
            Pick a category above to browse matching recipes. You can also search across the site from the top navigation.
          </p>
        </div>
      )}
    </motion.div>
  )
}

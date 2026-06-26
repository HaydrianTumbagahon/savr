import { motion } from 'framer-motion'
import { Heart, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../data/recipes'

type RecipeCardProps = {
  recipe: Recipe
  isSaved: boolean
  onToggleSave: (recipe: Recipe) => void
  loading?: boolean
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 16 } }
}

export default function RecipeCard({ recipe, isSaved, onToggleSave, loading }: RecipeCardProps) {
  if (loading) {
    return (
      <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface-muted)] p-6 shadow-neu animate-pulse">
        <div className="h-3 w-32 rounded-full bg-[var(--surface-soft)]" />
        <div className="mt-4 space-y-3">
          <div className="h-6 w-3/4 rounded-full bg-[var(--surface-soft)]" />
          <div className="h-4 w-full rounded-full bg-[var(--surface-soft)]" />
          <div className="grid grid-cols-3 gap-2">
            <span className="h-8 rounded-full bg-[var(--surface-soft)]" />
            <span className="h-8 rounded-full bg-[var(--surface-soft)]" />
            <span className="h-8 rounded-full bg-[var(--surface-soft)]" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6, scale: 1.02, boxShadow: '0 28px 100px rgba(15, 23, 42, 0.12)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[2rem] border border-white/80 ${recipe.palette} p-6 shadow-neu emboss-card text-[var(--text)] hover:border-[var(--border)] hover:bg-[var(--card-soft)]`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sage to-warm opacity-60" />
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)] dark:text-slate-950 shadow-sm">
          <Leaf className="h-3.5 w-3.5 text-sage-600" />
          {recipe.difficulty}
        </span>
        <button
          type="button"
          onClick={() => onToggleSave(recipe)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[var(--text)] dark:text-slate-950 shadow-sm transition hover:bg-slate-100 ${
            isSaved ? 'text-rose-600' : ''
          }`}
          aria-label={isSaved ? 'Remove saved recipe' : 'Save recipe'}
        >
          <Heart className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-7 mb-0 flex flex-1 flex-col justify-between space-y-4">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-[var(--text)]">{recipe.title}</h2>
          <p className="text-sm leading-6 text-[var(--text-muted)]">{recipe.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center justify-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[var(--text)] dark:text-slate-950 ring-1 ring-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="grid gap-3 border-t border-white/80 pt-4 text-sm text-slate-600 sm:grid-cols-2">
          <div className="inline-flex items-center justify-center rounded-full bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)] dark:text-slate-950 shadow-sm">
            {recipe.duration}
          </div>
          <div className="inline-flex items-center justify-center rounded-full bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)] dark:text-slate-950 shadow-sm">
            {recipe.servings}
          </div>
        </div>
        <div className="grid gap-3 border-t border-white/80 pt-4 text-sm text-slate-600 sm:grid-cols-2">
          <Link
            to={`/recipes/${recipe.id}`}
            className="inline-flex items-center justify-center rounded-full bg-[#81A6C6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6c92a8]"
          >
            View Recipe
          </Link>
          <button
            type="button"
            onClick={() => onToggleSave(recipe)}
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition ${
              isSaved ? 'bg-rose-600 hover:bg-rose-700 shadow-sm shadow-rose-200/50' : 'bg-[#274c5d] hover:bg-[#1f3e4a]'
            }`}
          >
            {isSaved ? 'Saved' : 'Save Recipe'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}

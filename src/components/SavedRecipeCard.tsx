import { motion } from 'framer-motion'
import { ArrowRight, Heart, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../data/recipes'

type SavedRecipeCardProps = {
  recipe: Recipe
  onRemove: (id: string) => void
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }
}

export default function SavedRecipeCard({ recipe, onRemove }: SavedRecipeCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }}
      whileHover={{ y: -4, scale: 1.02, boxShadow: '0 24px 80px rgba(15, 23, 42, 0.12)' }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card-soft)] p-6 shadow-neu backdrop-blur-xl transition hover:border-[var(--accent)]"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sage to-warm opacity-70" />
      <button
        type="button"
        onClick={() => onRemove(recipe.id)}
        className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-soft)] text-[var(--text)] transition hover:bg-rose-50 hover:text-rose-600"
        aria-label={`Remove ${recipe.title} from saved recipes`}
      >
        <X className="h-4 w-4" />
      </button>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage/10 text-xl">{recipe.flag}</span>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">{recipe.country}</p>
              <h2 className="text-2xl font-semibold text-[var(--text)]">{recipe.title}</h2>
            </div>
          </div>
          <p className="text-sm leading-6 text-[var(--text-muted)]">{recipe.description}</p>
          <div className="flex flex-wrap items-center gap-2">
            {recipe.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center justify-center rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 text-sm text-[var(--text-muted)] sm:items-end">
          <div className="rounded-full bg-[var(--surface-soft)] px-4 py-2 shadow-sm ring-1 ring-[var(--border)]">
            <span className="font-semibold text-[var(--text)]">{recipe.duration}</span>
          </div>
          <Link
            to={`/recipes/${recipe.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-95"
          >
            View recipe
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
            <Heart className="h-4 w-4" />
            Saved
          </div>
        </div>
      </div>
    </motion.article>
  )
}

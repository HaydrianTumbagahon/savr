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

export default function RecipeCard({ recipe, isSaved, onToggleSave, loading }: RecipeCardProps) {
  if (loading) {
    return (
      <div className="rounded-[2rem] border border-slate-200 bg-slate-100/80 p-6 shadow-neu animate-pulse">
        <div className="h-3 w-32 rounded-full bg-slate-200" />
        <div className="mt-4 space-y-3">
          <div className="h-6 w-3/4 rounded-full bg-slate-200" />
          <div className="h-4 w-full rounded-full bg-slate-200" />
          <div className="grid grid-cols-3 gap-2">
            <span className="h-8 rounded-full bg-slate-200" />
            <span className="h-8 rounded-full bg-slate-200" />
            <span className="h-8 rounded-full bg-slate-200" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className={`group relative overflow-hidden rounded-[2rem] border border-white/80 ${recipe.palette} p-6 shadow-neu`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sage to-warm opacity-60" />
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600 shadow-sm">
          <Leaf className="h-3.5 w-3.5 text-sage-600" />
          {recipe.difficulty}
        </span>
        <button
          type="button"
          onClick={() => onToggleSave(recipe)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm transition hover:bg-slate-100 ${
            isSaved ? 'text-rose-600' : ''
          }`}
          aria-label={isSaved ? 'Remove saved recipe' : 'Save recipe'}
        >
          <Heart className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-7 space-y-4">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-950">{recipe.title}</h2>
          <p className="text-sm leading-6 text-slate-600">{recipe.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="grid gap-3 border-t border-white/80 pt-4 text-sm text-slate-600 sm:grid-cols-2">
          <div className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 shadow-sm">
            {recipe.duration}
          </div>
          <div className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 shadow-sm">
            {recipe.servings}
          </div>
        </div>
        <div className="grid gap-3 border-t border-white/80 pt-4 text-sm text-slate-600 sm:grid-cols-2">
          <Link
            to={`/recipes/${recipe.id}`}
            className="inline-flex items-center justify-center rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            View Recipe
          </Link>
          <button
            type="button"
            onClick={() => onToggleSave(recipe)}
            className={`inline-flex items-center justify-center rounded-full bg-white/90 px-4 py-2 text-sm font-semibold transition ${
              isSaved ? 'text-rose-600 shadow-sm shadow-rose-200/50' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isSaved ? 'Saved' : 'Save Recipe'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}

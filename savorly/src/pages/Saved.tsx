import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import { useSavedRecipes } from '../hooks/useSavedRecipes'

export default function Saved() {
  const { savedRecipes, toggleSaved } = useSavedRecipes()

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.45 }} className="space-y-10">
      <div className="rounded-[2.5rem] border border-white/80 bg-white/90 p-8 shadow-neu backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-rose-100 text-rose-600">
            <Heart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Saved recipes</p>
            <h2 className="text-3xl font-semibold text-slate-950">Favorites for your next meal plan.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Recipes you save automatically show up here for quick access, offline planning, and calm menu building.
            </p>
          </div>
        </div>
      </div>

      {savedRecipes.length > 0 ? (
        <div className="grid gap-6 xl:grid-cols-2">
          {savedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} isSaved onToggleSave={toggleSaved} />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-950">No saved recipes yet</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Tap the save button on any recipe to keep your favorites ready for later.</p>
          </div>
          <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-950">Discover recipes</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Head back to the home page and browse trending meals, low-cost bowls, or holiday-inspired desserts.</p>
          </div>
        </div>
      )}
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Vegan']

export default function Categories() {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.45 }} className="space-y-8">
      <div className="rounded-[2.5rem] border border-white/80 bg-white/90 p-8 shadow-neu backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sage/10 text-sage-800">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Explore categories</p>
            <h2 className="text-3xl font-semibold text-slate-950">Recipe collections by mood and season.</h2>
          </div>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <motion.div key={category} whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Category</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">{category}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">A curated set of recipes crafted for easy, premium everyday cooking.</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

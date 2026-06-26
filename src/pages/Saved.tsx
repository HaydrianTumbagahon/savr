import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Heart, Search, Sparkles, Trash2 } from 'lucide-react'
import jsPDF from 'jspdf'
import SavedRecipeCard from '../components/SavedRecipeCard'
import { useSavedRecipes } from '../hooks/useSavedRecipes'

const pageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut', when: 'beforeChildren', staggerChildren: 0.08 }
  },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

const contentVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

const sectionTransition = {
  duration: 0.35,
  ease: 'easeOut'
}

export default function Saved() {
  const { savedRecipes, hydrated, removeSaved, clearSaved } = useSavedRecipes()
  const [filter, setFilter] = useState('')
  const [exporting, setExporting] = useState(false)

  const query = filter.trim().toLowerCase()

  const visibleRecipes = useMemo(() => {
    if (!query) return savedRecipes
    return savedRecipes.filter((recipe) =>
      [recipe.title, recipe.description, recipe.country, recipe.author, ...recipe.tags, ...recipe.ingredients]
        .join(' ')
        .toLowerCase()
        .includes(query)
    )
  }, [query, savedRecipes])

  const handleExportPdf = async () => {
    setExporting(true)
    try {
      const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
      const leftPadding = 40
      let cursor = 40

      pdf.setFontSize(22)
      pdf.setTextColor('#111827')
      pdf.text('Saved Savr Recipes', leftPadding, cursor)
      cursor += 32

      pdf.setFontSize(12)
      pdf.setTextColor('#4b5563')
      pdf.text(`Exported ${visibleRecipes.length} recipes`, leftPadding, cursor)
      cursor += 30

      visibleRecipes.forEach((recipe, index) => {
        if (cursor > 720) {
          pdf.addPage()
          cursor = 40
        }

        pdf.setFontSize(18)
        pdf.setTextColor('#111827')
        pdf.text(`${index + 1}. ${recipe.title}`, leftPadding, cursor)
        cursor += 24

        pdf.setFontSize(10)
        pdf.setTextColor('#6b7280')
        pdf.text(`${recipe.country} · ${recipe.duration} · ${recipe.servings} · ${recipe.difficulty}`, leftPadding, cursor)
        cursor += 18

        pdf.setFontSize(11)
        pdf.setTextColor('#374151')
        const descriptionLines = pdf.splitTextToSize(recipe.description, 490)
        pdf.text(descriptionLines, leftPadding, cursor)
        cursor += descriptionLines.length * 14 + 10

        pdf.setFontSize(11)
        pdf.setTextColor('#4b5563')
        pdf.text('Ingredients:', leftPadding, cursor)
        cursor += 16
        recipe.ingredients.forEach((ingredient) => {
          pdf.text(`• ${ingredient}`, leftPadding + 10, cursor)
          cursor += 14
          if (cursor > 740) {
            pdf.addPage()
            cursor = 40
          }
        })
        cursor += 10

        pdf.setFontSize(11)
        pdf.setTextColor('#4b5563')
        pdf.text('Tips:', leftPadding, cursor)
        cursor += 16
        recipe.tips.forEach((tip) => {
          const tipLines = pdf.splitTextToSize(`• ${tip}`, 490)
          pdf.text(tipLines, leftPadding + 10, cursor)
          cursor += tipLines.length * 14
          if (cursor > 740) {
            pdf.addPage()
            cursor = 40
          }
        })
        cursor += 24
      })

      pdf.save('savr-saved-recipes.pdf')
    } catch (error) {
      console.error(error)
    } finally {
      setExporting(false)
    }
  }

  if (!hydrated) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="rounded-[2rem] border border-slate-200 bg-white/90 px-10 py-8 shadow-neu">
          <p className="text-sm font-semibold text-slate-900">Loading saved recipes…</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-10"
    >
      <motion.div variants={contentVariants} whileInView="visible" initial="hidden" viewport={{ once: true, amount: 0.25 }} className="rounded-[2.5rem] border border-white/80 bg-white/90 p-8 shadow-neu backdrop-blur-xl">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Saved recipes</p>
          <h1 className="text-4xl font-semibold text-slate-950">Your curated meal collection.</h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            Everything is stored locally for offline access, installable use, and fast browsing when you need inspiration.
          </p>
        </div>
      </motion.div>

      <motion.div variants={contentVariants} whileInView="visible" initial="hidden" viewport={{ once: true, amount: 0.25 }} className="rounded-[2.5rem] border border-white/80 bg-white/90 p-6 shadow-neu backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Browse your collection</p>
            <h2 className="text-2xl font-semibold text-slate-950">Filter saved recipes</h2>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">Search by name, ingredient, country or flavor.</p>
          </div>
          <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-2">
            <div className="rounded-[1.75rem] bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Saved</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{savedRecipes.length}</p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Showing</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{visibleRecipes.length}</p>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Search saved recipes"
              className="w-full rounded-[1.75rem] border border-slate-200 bg-slate-50 px-12 py-4 text-sm text-slate-900 outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/20"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={visibleRecipes.length === 0 || exporting}
              onClick={handleExportPdf}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
            >
              <Download className="h-4 w-4" />
              {exporting ? 'Exporting…' : 'Export selected'}
            </button>
            <button
              type="button"
              onClick={clearSaved}
              disabled={savedRecipes.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400"
            >
              <Trash2 className="h-4 w-4" />
              Clear all
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {visibleRecipes.length > 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={sectionTransition} className="grid gap-6 xl:grid-cols-2">
            {visibleRecipes.map((recipe) => (
              <SavedRecipeCard key={recipe.id} recipe={recipe} onRemove={removeSaved} />
            ))}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={sectionTransition} className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-10 text-center shadow-sm">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-700">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-slate-950">No saved recipes found</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Refine your search or head back to the homepage to save new favorites for offline planning.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

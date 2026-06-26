import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import { ArrowLeft, Download, Heart, ImageIcon, Leaf, Sparkles, Timer } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { recipes } from '../data/recipes'
import { useSavedRecipes } from '../hooks/useSavedRecipes'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut', when: 'beforeChildren', staggerChildren: 0.08 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: 'easeInOut' } }
}

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }
}

export default function RecipeView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { savedRecipes, isSaved, toggleSaved } = useSavedRecipes()
  const [checking, setChecking] = useState<Record<string, boolean>>({})
  const recipe = useMemo(() => recipes.find((item) => item.id === id), [id])
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!recipe) {
      navigate('/')
    }
  }, [navigate, recipe])

  if (!recipe) {
    return null
  }

  const relatedRecipes = recipes.filter((item) => item.country === recipe.country && item.id !== recipe.id).slice(0, 3)

  const toggleIngredient = (ingredient: string) => {
    setChecking((current) => ({ ...current, [ingredient]: !current[ingredient] }))
  }

  const handleExportPdf = async () => {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
    const width = pdf.internal.pageSize.getWidth()
    let y = 50

    pdf.setFillColor('#fdf7f1')
    pdf.rect(0, 0, width, pdf.internal.pageSize.getHeight(), 'F')
    pdf.setFontSize(22)
    pdf.setTextColor('#1f2937')
    pdf.text(recipe.title, 40, y)
    y += 28

    pdf.setFontSize(11)
    pdf.setTextColor('#475569')
    pdf.text(`${recipe.author} · ${recipe.country} · ${recipe.duration} · ${recipe.servings} · ${recipe.difficulty}`, 40, y)
    y += 24
    pdf.setFontSize(12)
    pdf.setTextColor('#334155')
    pdf.text(recipe.description, 40, y, { maxWidth: width - 80 })
    y += 28

    try {
      if (cardRef.current) {
        const canvas = await html2canvas(cardRef.current, { scale: 2, useCORS: true })
        const imgData = canvas.toDataURL('image/png')
        pdf.addImage(imgData, 'PNG', 40, y, width - 80, 220)
        y += 240
      }
    } catch {
      // ignore image failover
    }

    const printLines = (text: string, options?: { maxWidth?: number }) => {
      const lines = pdf.splitTextToSize(text, options?.maxWidth ?? width - 80)
      pdf.text(lines, 40, y)
      y += lines.length * 14
    }

    y += 10
    pdf.setFontSize(14)
    pdf.setTextColor('#0f172a')
    pdf.text('Ingredients', 40, y)
    y += 18
    pdf.setFontSize(11)
    pdf.setTextColor('#334155')
    recipe.ingredients.forEach((ingredient) => {
      printLines(`• ${ingredient}`)
      y += 4
      if (y > pdf.internal.pageSize.getHeight() - 120) {
        pdf.addPage()
        y = 40
      }
    })

    y += 14
    pdf.setFontSize(14)
    pdf.setTextColor('#0f172a')
    pdf.text('Instructions', 40, y)
    y += 18
    pdf.setFontSize(11)
    recipe.instructions.forEach((instruction, index) => {
      printLines(`${index + 1}. ${instruction}`)
      y += 4
      if (y > pdf.internal.pageSize.getHeight() - 120) {
        pdf.addPage()
        y = 40
      }
    })

    y += 14
    pdf.setFontSize(14)
    pdf.setTextColor('#0f172a')
    pdf.text('Tips', 40, y)
    y += 18
    pdf.setFontSize(11)
    recipe.tips.forEach((tip) => {
      printLines(`• ${tip}`)
      y += 4
      if (y > pdf.internal.pageSize.getHeight() - 120) {
        pdf.addPage()
        y = 40
      }
    })

    pdf.save(`${recipe.title.replace(/\s+/g, '_').toLowerCase()}.pdf`)
  }

  const handleDownloadImage = async () => {
    if (!cardRef.current) return
    const canvas = await html2canvas(cardRef.current, { scale: 2, useCORS: true })
    const link = document.createElement('a')
    link.download = `${recipe.title.replace(/\s+/g, '_').toLowerCase()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <AnimatePresence>
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="space-y-10"
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div ref={cardRef} className="overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/90 shadow-neu backdrop-blur-xl">
          <motion.div variants={contentVariants} whileInView="visible" initial="hidden" viewport={{ once: true, amount: 0.3 }} className="relative h-[320px] sm:h-[420px] md:h-[520px]">
            <img src={recipe.image} alt={recipe.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-2xl shadow-slate-950/10 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{recipe.country}</p>
                  <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">{recipe.title}</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{recipe.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSaved(recipe)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                    isSaved(recipe.id)
                      ? 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'
                      : 'bg-slate-950 text-white hover:bg-slate-800'
                  }`}
                >
                  <Heart className="h-4 w-4" />
                  {isSaved(recipe.id) ? 'Saved' : 'Save Recipe'}
                </button>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-10 px-4 py-8 md:px-6 lg:px-10 lg:grid-cols-[1.45fr_0.95fr]">
            <div className="space-y-8">
              <section className="grid gap-4 rounded-[2rem] border border-slate-100 bg-slate-50/90 p-6 shadow-sm">
                <div className="grid gap-3 md:grid-cols-4">
                  <div className="rounded-[1.75rem] bg-white/90 p-5 text-center shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Time</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">{recipe.duration}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-white/90 p-5 text-center shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Servings</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">{recipe.servings}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-white/90 p-5 text-center shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Difficulty</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">{recipe.difficulty}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-white/90 p-5 text-center shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Calories</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">{recipe.calories}</p>
                  </div>
                </div>
              </section>

              <section className="grid gap-6 rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu">
                <div className="flex items-center gap-3">
                  <Leaf className="h-5 w-5 text-sage-700" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Ingredients</p>
                    <h2 className="text-2xl font-semibold text-slate-950">Checklist</h2>
                  </div>
                </div>
                <div className="grid gap-3">
                  {recipe.ingredients.map((ingredient) => (
                    <label
                      key={ingredient}
                      className="flex cursor-pointer items-center gap-3 rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-slate-300"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(checking[ingredient])}
                        onChange={() => toggleIngredient(ingredient)}
                        className="h-4 w-4 rounded accent-sage"
                      />
                      <span>{ingredient}</span>
                    </label>
                  ))}
                </div>
              </section>

              <section className="grid gap-6 rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-slate-700" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Tips</p>
                    <h2 className="text-2xl font-semibold text-slate-950">Cook smarter</h2>
                  </div>
                </div>
                <ul className="space-y-3 text-sm leading-7 text-slate-600">
                  {recipe.tips.map((tip) => (
                    <li key={tip} className="rounded-[1.75rem] border border-slate-100 bg-slate-50 px-4 py-3">
                      {tip}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-8">
              <section className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Export</p>
                    <h3 className="text-xl font-semibold text-slate-950">Premium recipe card</h3>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" />
                    Export PDF
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadImage}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <ImageIcon className="h-4 w-4" />
                    Download Image
                  </button>
                </div>
              </section>

              <section className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu">
                <div className="flex items-center gap-3">
                  <Timer className="h-5 w-5 text-slate-700" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Inspiration</p>
                    <h3 className="text-xl font-semibold text-slate-950">Related recipes</h3>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  {relatedRecipes.length ? (
                    relatedRecipes.map((item) => (
                      <div key={item.id} className="rounded-[1.75rem] border border-slate-100 bg-slate-50 p-4 shadow-sm">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.country}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigate(`/recipes/${item.id}`)}
                            className="rounded-full bg-slate-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm leading-7 text-slate-600">Browse the homepage for more seasonal recipes.</p>
                  )}
                </div>
              </section>
            </aside>
          </div>

          <div className="rounded-[2rem] border border-white/80 bg-slate-50/90 p-6 shadow-neu">
            <div className="grid gap-6">
              {recipe.instructions.map((step, index) => (
                <motion.div
                  key={step}
                  variants={contentVariants}
                  whileInView="visible"
                  initial="hidden"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.35 }}
                  className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-3xl bg-gradient-to-br from-sage to-slate-950 text-white">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-950">Step {index + 1}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

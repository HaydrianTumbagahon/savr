import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import AutoCarousel from '../components/AutoCarousel'
import { recipes } from '../data/recipes'
import { newsTopics } from '../data/news'
import type { Recipe } from '../data/recipes'
import { useSavedRecipes } from '../hooks/useSavedRecipes'
import { useSearch } from '../hooks/useSearch'

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { when: 'beforeChildren', staggerChildren: 0.08, type: 'spring', stiffness: 90, damping: 16 }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 18 } }
}


export default function Home() {
  const navigate = useNavigate()
  const { query, category } = useSearch()
  const [loading, setLoading] = useState(true)
  const { isSaved, toggleSaved } = useSavedRecipes()

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timeout)
  }, [])

  const queryLower = query.toLowerCase().trim()
  const categoryLower = category.toLowerCase().trim()

  const filteredRecipes = useMemo(
    () =>
      recipes.filter((recipe) => {
        const matchesCategory = !categoryLower || recipe.tags.some((tag) => tag.toLowerCase() === categoryLower)
        const matchesQuery = !queryLower || [
          recipe.title,
          recipe.description,
          recipe.author,
          recipe.country,
          ...recipe.tags,
          ...recipe.ingredients
        ]
          .join(' ')
          .toLowerCase()
          .includes(queryLower)
        return matchesCategory && matchesQuery
      }),
    [categoryLower, queryLower]
  )

  const popularRecipes = filteredRecipes.filter((recipe) => recipe.popular)
    const countryRecipes = filteredRecipes.filter((recipe) => recipe.country)
  const easyLowCost = filteredRecipes.filter((recipe) => recipe.cost === 'Low' || recipe.difficulty === 'Easy')
  const lowCalorie = filteredRecipes.filter((recipe) => recipe.calories <= 380)

  const dateSeed = useMemo(() => {
    const date = new Date()
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  }, [])

  const dishOfTheDay = useMemo(() => {
    const seed = dateSeed
    const index = seed
      .split('')
      .reduce((sum, char) => sum + char.charCodeAt(0), 0)
      .toString()
      .split('')
      .reduce((sum, digit) => sum + Number(digit), 0)

    const matching = recipes.filter((recipe) => recipe.tags.some((tag) => tag === 'Breakfast' || tag === 'Dinner' || tag === 'Lunch' || tag === 'Dessert' || tag === 'Snacks' || tag === 'Vegan' || tag === 'Seafood' || tag === 'Comfort'))
    return matching[index % matching.length]
  }, [dateSeed])

  const buildRecipeList = (recipeList: Recipe[]) =>
    recipeList.length > 20 ? recipeList.slice(0, 20) : recipeList

  const carouselPopular = buildRecipeList(popularRecipes)
  const carouselCountry = buildRecipeList(countryRecipes)
  const carouselEasyLowCost = buildRecipeList(easyLowCost)
  const carouselLowCalorie = buildRecipeList(lowCalorie)

  return (
    <AnimatePresence mode="wait">
        <section className="rounded-[2.5rem] border border-white/80 p-8 md:p-12 embossed-panel">
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="space-y-6 lg:max-w-xl">
              <motion.h1
                variants={itemVariants}
                className="text-4xl font-semibold leading-tight tracking-tight text-[#81A6C6] sm:text-5xl lg:text-6xl"
              >
                Calm culinary discovery with thoughtful recipes and soft motion.
              </motion.h1>
              <motion.p variants={itemVariants} className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Search seasonal dishes, save favorites, and browse limited-cost meals in a visually soothing, gradient-filled kitchen experience.
              </motion.p>
              <motion.div variants={itemVariants} className="py-2" />
            </div>
            <motion.div variants={itemVariants} className="relative grid min-h-[340px] h-auto rounded-[2.5rem] border border-white/80 p-5 shadow-xl shadow-slate-900/5 sm:min-h-[420px]">
              <div className="relative flex min-h-[340px] flex-col justify-between rounded-[2rem] bg-white/90 p-6 shadow-inner shadow-slate-900/10 sm:min-h-[420px]">
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Dish of the day</p>
                      <h2 className="text-3xl font-semibold text-slate-950">{dishOfTheDay.title}</h2>
                    </div>
                    <p className="max-w-xl text-sm leading-6 text-slate-600">{dishOfTheDay.description}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Duration</p>
                      <p className="mt-2 text-lg font-semibold text-slate-950">{dishOfTheDay.duration}</p>
                    </div>
                    <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Country</p>
                      <p className="mt-2 text-lg font-semibold text-slate-950">{dishOfTheDay.country}</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/recipes/${dishOfTheDay.id}`)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-soft)]"
                    >
                      View recipe
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSaved(dishOfTheDay)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
                    >
                      {isSaved(dishOfTheDay.id) ? 'Saved' : 'Save for later'}
                    </button>
                  </div>
                </div>
            </motion.div>
          </div>
        </section>

        <motion.section variants={sectionVariants} className="space-y-6" whileInView="visible" initial="hidden" viewport={{ once: true, amount: 0.2 }}>
          <h2 className="text-3xl font-semibold text-[var(--text)]">Popular Right Now</h2>
          <AutoCarousel className="pb-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <RecipeCard key={index} recipe={recipes[index]} isSaved={false} onToggleSave={() => undefined} loading />
                ))
              : carouselPopular.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                ))}
          </AutoCarousel>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <h2 className="text-3xl font-semibold text-[var(--text)]">Best Recipes by Country</h2>
          <AutoCarousel className="pb-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <RecipeCard key={index} recipe={recipes[index]} isSaved={false} onToggleSave={() => undefined} loading />
                ))
              : carouselCountry.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                ))}
          </AutoCarousel>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <h2 className="text-3xl font-semibold text-[var(--text)]">Easy & Low-Cost Meals</h2>
          <AutoCarousel className="pb-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <RecipeCard key={index} recipe={recipes[index]} isSaved={false} onToggleSave={() => undefined} loading />
                ))
              : carouselEasyLowCost.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                ))}
          </AutoCarousel>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <h2 className="text-3xl font-semibold text-[var(--text)]">Low-Calorie Favorites</h2>
          <AutoCarousel className="pb-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <RecipeCard key={index} recipe={recipes[index]} isSaved={false} onToggleSave={() => undefined} loading />
                ))
              : carouselLowCalorie.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                ))}
          </AutoCarousel>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <h2 className="text-3xl font-semibold text-[var(--text)]">Latest Savr News</h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {newsTopics.map((item) => (
              <motion.article
                key={item.slug}
                variants={itemVariants}
                className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu backdrop-blur-xl"
              >
                <div className="inline-flex items-center gap-3 rounded-full bg-sage/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-sage-800">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-white text-sage-700 shadow-sm">{item.icon}</span>
                  {item.tag}
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.excerpt}</p>
                <Link
                  to={`/news/${item.slug}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Read more
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </motion.section>

    </AnimatePresence>
  )
}

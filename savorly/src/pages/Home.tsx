import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import { ArrowRight, BookOpen, Globe2, Newspaper, Sparkles, Search } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import { recipes } from '../data/recipes'
import { useSavedRecipes } from '../hooks/useSavedRecipes'

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
}

const newsItems = [
  {
    title: 'Chef-driven meal plans for busy evenings',
    tag: 'Food News',
    excerpt: 'Seasonal menus that deliver flavor without fuss, crafted for effortless weekday dining.'
  },
  {
    title: 'The calm cooking trend reshaping home kitchens',
    tag: 'Wellness',
    excerpt: 'Slow simmering, simple plating, and mindful ingredients are creating a gentler dinner routine.'
  },
  {
    title: 'New pantry staples for dreamy breakfasts',
    tag: 'Breakfast',
    excerpt: 'From nutty granolas to citrus-infused porridges, these staples make morning prep feel luxurious.'
  }
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const { savedCount, isSaved, toggleSaved } = useSavedRecipes()

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timeout)
  }, [])

  const queryLower = query.toLowerCase().trim()

  const filteredRecipes = useMemo(
    () =>
      recipes.filter((recipe) => {
        if (!queryLower) return true
        return [recipe.title, recipe.description, recipe.author, recipe.country, ...recipe.tags]
          .join(' ')
          .toLowerCase()
          .includes(queryLower)
      }),
    [queryLower]
  )

  const popularRecipes = filteredRecipes.filter((recipe) => recipe.popular).slice(0, 5)
  const countryRecipes = filteredRecipes.slice(0, 6)
  const easyLowCost = filteredRecipes.filter((recipe) => recipe.cost === 'Low' || recipe.difficulty === 'Easy').slice(0, 4)
  const lowCalorie = filteredRecipes.filter((recipe) => recipe.calories <= 380).slice(0, 4)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={sectionVariants}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="space-y-16"
      >
        <section className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/90 p-8 shadow-neu backdrop-blur-xl md:p-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#fff6ed]/90 to-transparent opacity-90" />
          <div className="absolute left-10 top-20 h-44 w-44 rounded-full bg-gradient-to-br from-sage to-[#e9dcc7] opacity-50 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="space-y-6 lg:max-w-xl">
              <motion.p
                variants={itemVariants}
                className="inline-flex items-center gap-3 rounded-full bg-sage/10 px-4 py-2 text-sm font-semibold text-sage-800 ring-1 ring-sage/20"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-sage-700 shadow-sm">✨</span>
                Discover joy in every bite
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="text-5xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl"
              >
                Calm culinary discovery with thoughtful recipes and soft motion.
              </motion.h1>
              <motion.p variants={itemVariants} className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Search seasonal dishes, save favorites, and browse limited-cost meals in a visually soothing, gradient-filled kitchen experience.
              </motion.p>
              <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-[1fr_auto]">
                <div className="relative rounded-full border border-slate-200 bg-white/90 px-4 py-3 shadow-sm shadow-slate-900/5 focus-within:border-sage focus-within:ring-2 focus-within:ring-sage/20">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search recipes, ingredients, countries..."
                    className="w-full bg-transparent pl-12 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
                <button className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800">
                  Browse all
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </motion.div>
              <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Recipes</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{filteredRecipes.length}</p>
                </div>
                <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Saved</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{savedCount}</p>
                </div>
                <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Vibes</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">Serene</p>
                </div>
              </motion.div>
            </div>
            <motion.div variants={itemVariants} className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-[#fffbf7] via-[#f4ece5] to-[#f3e7de] p-5 shadow-xl shadow-slate-900/5">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-[#fad9bf] to-transparent opacity-80 blur-3xl" />
              <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#fff6ec] to-[#f9f3ef] p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_48%)]" />
                <div className="relative flex h-full flex-col justify-between rounded-[2rem] bg-white/90 p-6 shadow-inner shadow-slate-900/10">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-3 rounded-full bg-sage/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sage-800">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-sage-700 shadow-sm">🥑</span>
                      Fresh modern menu
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Dish of the day</p>
                      <h2 className="text-3xl font-semibold text-slate-950">Silken citrus toast with whipped honey ricotta</h2>
                    </div>
                    <p className="max-w-xl text-sm leading-6 text-slate-600">
                      A floating hero plate with bright textures, gentle herbs, and easy morning flavor.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Time</p>
                      <p className="mt-2 text-lg font-semibold text-slate-950">18 min</p>
                    </div>
                    <div className="rounded-[2rem] border border-slate-100 bg-slate-50/90 p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Mood</p>
                      <p className="mt-2 text-lg font-semibold text-slate-950">Bright & calm</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Popular Right Now</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Trending recipes everyone is loving.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">Scroll through today’s favorites and save the meals that feel just right.</p>
          </div>
          <div className="overflow-x-auto pb-3">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.08 } }
              }}
              className="flex gap-4 pr-6 md:pr-0"
            >
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <motion.div key={index} variants={itemVariants} className="min-w-[280px] flex-1">
                      <RecipeCard
                        recipe={recipes[index]}
                        isSaved={false}
                        onToggleSave={() => undefined}
                        loading
                      />
                    </motion.div>
                  ))
                : popularRecipes.map((recipe) => (
                    <motion.div key={recipe.id} variants={itemVariants} className="min-w-[280px] flex-1 md:min-w-[320px]">
                      <RecipeCard recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                    </motion.div>
                  ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Best Recipes by Country</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">A bento-style tour of flavor.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">From coastal Japan to vibrant India, explore global recipes with calm, easy styling.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <motion.div key={index} variants={itemVariants} className="h-64 rounded-[2rem] border border-slate-200 bg-slate-100/80 p-6 shadow-neu animate-pulse" />
                ))
              : countryRecipes.map((recipe, index) => (
                  <motion.article
                    key={recipe.id}
                    variants={itemVariants}
                    className={`group relative overflow-hidden rounded-[2.2rem] border border-white/80 bg-gradient-to-br p-6 shadow-neu ${
                      index % 3 === 0 ? 'from-[#fff4ec] via-[#f9efe8] to-[#f8f1ea]' : index % 3 === 1 ? 'from-[#eff8f8] via-[#f4f6f5] to-[#f6f1ee]' : 'from-[#f9f2ed] via-[#fbf5f0] to-[#f9efe6]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-3xl">{recipe.flag}</p>
                        <p className="mt-4 text-sm uppercase tracking-[0.24em] text-slate-500">{recipe.country}</p>
                      </div>
                      <span className="rounded-full border border-white/80 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700 shadow-sm">
                        {recipe.cost}
                      </span>
                    </div>
                    <div className="mt-8 space-y-4">
                      <h3 className="text-2xl font-semibold text-slate-950">{recipe.title}</h3>
                      <p className="text-sm leading-6 text-slate-600">{recipe.description}</p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 ring-1 ring-white/70">
                        {recipe.duration}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaved(recipe)}
                        className="rounded-full bg-white/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-800 transition hover:bg-slate-100"
                      >
                        {isSaved(recipe.id) ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </motion.article>
                ))}
          </div>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Easy & Low-Cost Meals</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Simple recipes for every weeknight.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">Balanced meals that feel premium without the extra spend.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="h-64 rounded-[2rem] border border-slate-200 bg-slate-100/80 p-6 shadow-neu animate-pulse"
                  />
                ))
              : easyLowCost.map((recipe) => (
                  <motion.div key={recipe.id} variants={itemVariants}>
                    <RecipeCard recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                  </motion.div>
                ))}
          </div>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Low-Calorie Favorites</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Bright recipes under 380 calories.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">Refreshing meals that keep your day light and satisfying.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="h-64 rounded-[2rem] border border-slate-200 bg-slate-100/80 p-6 shadow-neu animate-pulse"
                  />
                ))
              : lowCalorie.map((recipe) => (
                  <motion.div key={recipe.id} variants={itemVariants}>
                    <RecipeCard recipe={recipe} isSaved={isSaved(recipe.id)} onToggleSave={toggleSaved} />
                  </motion.div>
                ))}
          </div>
        </motion.section>

        <motion.section variants={sectionVariants} className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Latest Food News</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Kitchen stories and flavor inspiration.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">Catch the latest trends and small changes that make cooking feel luxurious.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {newsItems.map((item, index) => (
              <motion.article
                key={item.title}
                variants={itemVariants}
                className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu backdrop-blur-xl"
              >
                <div className="inline-flex items-center gap-3 rounded-full bg-sage/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-sage-800">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-white text-sage-700 shadow-sm">📰</span>
                  {item.tag}
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.excerpt}</p>
                <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800">
                  Read more
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.footer variants={sectionVariants} className="rounded-[2.5rem] border border-white/80 bg-[#fffaf2]/90 p-8 shadow-neu backdrop-blur-xl md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr]">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Savorly</p>
              <h3 className="text-3xl font-semibold text-slate-950">The calm recipe destination for joyful cooking.</h3>
              <p className="max-w-xl text-sm leading-7 text-slate-600">Soft gradients, easy saves, and a curated set of recipes designed to feel premium without pressure.</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Links</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>Home</li>
                <li>Categories</li>
                <li>Saved Recipes</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Company</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>About</li>
                <li>Careers</li>
                <li>Privacy</li>
                <li>Support</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Newsletter</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">Stay in the loop with recipe drops, seasonal menus, and subtle kitchen inspiration.</p>
            </div>
          </div>
        </motion.footer>
      </motion.div>
    </AnimatePresence>
  )
}

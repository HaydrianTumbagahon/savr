import { useMemo, useState, useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import { ArrowRight, ArrowLeft, Clock, Newspaper } from 'lucide-react'
import { latestNews, newsTopics } from '../data/news'
import type { NewsArticle, NewsTopic } from '../data/news'

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut', when: 'beforeChildren', staggerChildren: 0.08 } },
  exit: { opacity: 0, y: -24, transition: { duration: 0.3, ease: 'easeInOut' } }
}

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } }
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export default function News() {
  const { topic } = useParams<{ topic?: string }>()
  const navigate = useNavigate()
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
  const [articleHtml, setArticleHtml] = useState<string | null>(null)
  const [articleLoading, setArticleLoading] = useState(false)
  const [articleError, setArticleError] = useState<string | null>(null)
  const selectedTopic = useMemo(() => newsTopics.find((item) => item.slug === topic), [topic])

  if (topic && !selectedTopic) {
    return <Navigate to="/news" replace />
  }

  const articles = selectedTopic ? selectedTopic.articles.map((article) => ({ ...article, topic: selectedTopic.title, topicSlug: selectedTopic.slug })) : latestNews
  const pageTitle = selectedTopic ? selectedTopic.title : 'Savr News'
  const pageExcerpt = selectedTopic
    ? selectedTopic.description
    : 'Browse the latest food, wellness, and breakfast stories from Savr to spark your kitchen routine.'
  const pageDetail = selectedTopic ? selectedTopic.detail : 'Explore the latest food, wellness, and breakfast coverage curated from trusted recipe, review, and ingredients news sources.'
  const todaySeed = new Date().getDate()
  const topHeadlines = useMemo(() => {
    const sorted = [...latestNews].sort((a, b) => {
      if (b.views !== a.views) return b.views - a.views
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    })
    const offset = todaySeed % sorted.length
    return [...sorted.slice(offset), ...sorted.slice(0, offset)].slice(0, 3)
  }, [todaySeed])

  useEffect(() => {
    let mounted = true
    if (!selectedArticle) {
      setArticleHtml(null)
      setArticleError(null)
      setArticleLoading(false)
      return
    }

    const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:5174'
    const fetchUrl = selectedArticle.url
    if (!fetchUrl) {
      setArticleError('No source URL available for this article')
      return
    }

    setArticleLoading(true)
    setArticleError(null)
    setArticleHtml(null)

    fetch(`${apiBase}/api/fetchArticle?url=${encodeURIComponent(fetchUrl)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return
        if (data.error) {
          setArticleError(data.error)
        } else {
          setArticleHtml(data.content || data.html || null)
        }
      })
      .catch((err) => {
        console.error('fetch article error', err)
        if (!mounted) return
        setArticleError('Failed to load article content')
      })
      .finally(() => {
        if (mounted) setArticleLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [selectedArticle])

  return (
    <AnimatePresence>
      <motion.div variants={pageVariants} initial="hidden" animate="visible" exit="exit" className="space-y-10">
        <motion.section variants={sectionVariants} className="rounded-[2.5rem] border border-white/80 bg-[var(--card)] p-8 shadow-neu backdrop-blur-xl">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">News</p>
              <h1 className="text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">{pageTitle}</h1>
              <p className="max-w-3xl text-base leading-8 text-slate-600">{pageExcerpt}</p>
            </div>
            <div className="mx-auto w-full max-w-7xl space-y-4 rounded-[2rem] border border-slate-100 bg-white/95 p-6 shadow-sm">
              <div className="inline-flex items-center gap-3 rounded-full bg-sage/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-sage-900">
                <Newspaper className="h-4 w-4" />
                Top headlines
              </div>
              <p className="text-sm text-slate-600">Top headlines refresh daily and are ranked by view count and recent popularity.</p>
              <div className="grid gap-4 lg:grid-cols-3">
                {topHeadlines.map((article) => (
                  <div key={article.id} className="rounded-2xl bg-slate-50 p-6">
                    <p className="text-sm font-semibold text-slate-950">{article.title}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-500">{article.source} · {formatDate(article.publishedAt)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section variants={sectionVariants} className="grid gap-6">
          <div className="space-y-6 w-full">
            <div className="flex flex-col gap-3 rounded-[2rem] border border-white/80 bg-[var(--surface)] p-6 shadow-neu w-full">
              <div className="flex flex-wrap items-center gap-3 w-full">
                {selectedTopic ? (
                  <button
                    type="button"
                    onClick={() => navigate('/news')}
                    className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    Back to news
                  </button>
                ) : (
                  <Link to="/news" className="inline-flex items-center gap-2 rounded-full border bg-sage/10 px-4 py-2 text-sm font-semibold text-sage-900 transition hover:bg-sage/20">
                    All topics
                  </Link>
                )}
                {newsTopics.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/news/${item.slug}`}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${selectedTopic?.slug === item.slug ? 'bg-[var(--accent)] border-[var(--accent)] text-white' : 'bg-white/90 border-slate-200 text-slate-800 hover:bg-slate-50'}`}
                  >
                    <span>{item.icon}</span>
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-neu">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-[var(--text)]">{selectedTopic ? `${selectedTopic.title} stories` : 'Latest headlines'}</h2>
                <p className="text-sm leading-7 text-slate-600">{selectedTopic ? selectedTopic.excerpt : 'Read the most recent Savr news across food, wellness, and breakfast categories.'}</p>
              </div>
              {selectedTopic ? (
                <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-700">
                  <p className="font-semibold text-slate-950">About {selectedTopic.title}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{pageDetail}</p>
                </div>
              ) : null}
              <div className="mt-6 space-y-4">
                {articles.length > 0 ? (
                    articles.map((article: NewsArticle) => (
                      <article
                        key={article.id}
                        onClick={() => setSelectedArticle(article)}
                        className="cursor-pointer rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5"
                      >
                      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[var(--text-muted)] ring-1 ring-slate-200">
                          <Clock className="h-4 w-4" />
                          {formatDate(article.publishedAt)}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sage-800">
                          {article.topic}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-slate-950">{article.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{article.excerpt}</p>
                      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-700">
                        <span className="font-semibold">{article.source}</span>
                        <button
                          type="button"
                          onClick={() => navigate(`/news/${article.topicSlug}`)}
                          className="inline-flex items-center gap-2 text-[var(--accent)] transition hover:text-[var(--accent-soft)]"
                        >
                          View topic
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="rounded-[1.75rem] border border-dashed border-slate-200 bg-white/80 p-8 text-sm text-slate-600">No news stories found for this topic.</div>
                )}
              </div>
            </div>
          </div>
        </motion.section>

        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedArticle(null)} />
            <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lg overflow-auto max-h-[90vh]">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <div className="mt-4">
                <h2 className="text-2xl font-semibold text-slate-900">{selectedArticle.title}</h2>
                <p className="mt-2 text-sm text-slate-500">{selectedArticle.source} · {formatDate(selectedArticle.publishedAt)} · {selectedArticle.readingTime}</p>
                <div className="mt-4 text-sm leading-7 text-slate-700">
                  {articleLoading ? (
                    <p className="text-slate-500">Loading article content…</p>
                  ) : articleError ? (
                    <p className="text-red-600">{articleError}</p>
                  ) : articleHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: articleHtml }} />
                  ) : (
                    <>
                      <p>{selectedArticle.excerpt}</p>
                      <p className="mt-4 text-sm text-slate-600">{pageDetail}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </motion.div>
    </AnimatePresence>
  )
}

import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import ErrorBoundary from './components/ErrorBoundary'
import { SavedRecipesProvider } from './hooks/useSavedRecipes'
import { SearchProvider } from './hooks/useSearch'

const Home = lazy(() => import('./pages/Home'))
const SearchResults = lazy(() => import('./pages/SearchResults'))
const Categories = lazy(() => import('./pages/Categories'))
const News = lazy(() => import('./pages/News'))
const RecipeView = lazy(() => import('./pages/RecipeView'))
const Saved = lazy(() => import('./pages/Saved'))
const About = lazy(() => import('./pages/About'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Support = lazy(() => import('./pages/Support'))
const Contact = lazy(() => import('./pages/Contact'))

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <SearchProvider>
          <SavedRecipesProvider>
            <Suspense
              fallback={
                <div className="grid min-h-[60vh] place-items-center px-5">
                  <div className="inline-flex items-center gap-3 rounded-[2rem] border border-[var(--border)] bg-[var(--card-soft)] px-6 py-5 text-sm font-semibold text-[var(--text)] shadow-neu">
                    Loading Savr...
                  </div>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  <Route index element={<Home />} />
                  <Route path="search" element={<SearchResults />} />
                  <Route path="news/:topic?" element={<News />} />
                  <Route path="categories/:category?" element={<Categories />} />
                  <Route path="recipes/:id" element={<RecipeView />} />
                  <Route path="saved" element={<Saved />} />
                  <Route path="about" element={<About />} />
                  <Route path="privacy" element={<Privacy />} />
                  <Route path="support" element={<Support />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </Suspense>
          </SavedRecipesProvider>
        </SearchProvider>
      </ErrorBoundary>
    </BrowserRouter>
  )
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Recipe } from '../data/recipes'

const STORAGE_KEY = 'savr-saved-recipes'
const LEGACY_STORAGE_KEY = 'savorly-saved-recipes'

type SavedRecipesContextValue = {
  savedRecipes: Recipe[]
  savedIds: string[]
  savedCount: number
  hydrated: boolean
  isSaved: (id: string) => boolean
  toggleSaved: (recipe: Recipe) => void
  removeSaved: (id: string) => void
  clearSaved: () => void
}

const SavedRecipesContext = createContext<SavedRecipesContextValue | null>(null)

export function SavedRecipesProvider({ children }: { children: ReactNode }) {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const persisted = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY)
      if (persisted) {
        setSavedRecipes(JSON.parse(persisted) as Recipe[])
      }
    } catch {
      setSavedRecipes([])
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRecipes))
    } catch {
      // persistence failed silently
    }
  }, [hydrated, savedRecipes])

  const savedIds = useMemo(() => savedRecipes.map((recipe) => recipe.id), [savedRecipes])

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds]
  )

  const toggleSaved = useCallback((recipe: Recipe) => {
    setSavedRecipes((current) =>
      current.some((item) => item.id === recipe.id)
        ? current.filter((item) => item.id !== recipe.id)
        : [...current, recipe]
    )
  }, [])

  const removeSaved = useCallback((id: string) => {
    setSavedRecipes((current) => current.filter((item) => item.id !== id))
  }, [])

  const clearSaved = useCallback(() => {
    setSavedRecipes([])
  }, [])

  const contextValue = useMemo(
    () => ({ savedRecipes, savedIds, savedCount: savedRecipes.length, hydrated, isSaved, toggleSaved, removeSaved, clearSaved }),
    [savedRecipes, savedIds, hydrated, isSaved, toggleSaved, removeSaved, clearSaved]
  )

  return <SavedRecipesContext.Provider value={contextValue}>{children}</SavedRecipesContext.Provider>
}

export function useSavedRecipes() {
  const context = useContext(SavedRecipesContext)
  if (!context) {
    throw new Error('useSavedRecipes must be used within a SavedRecipesProvider')
  }
  return context
}

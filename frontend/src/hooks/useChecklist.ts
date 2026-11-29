import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { ChecklistItem } from '../types'

export function useChecklist(storageKey: string, initialItems: ChecklistItem[]) {
  const [items, setItems] = useLocalStorage<ChecklistItem[]>(storageKey, initialItems)

  const toggleItem = useCallback((itemId: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, completed: !item.completed } : item))
    )
  }, [setItems])

  const markAll = useCallback((completed: boolean) => {
    setItems((prev) => prev.map((item) => ({ ...item, completed })))
  }, [setItems])

  const completedCount = items.filter((i) => i.completed).length
  const total = items.length
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100)

  return { items, toggleItem, markAll, completedCount, total, percent }
}

// For categorized checklists (documents page)
export function useCategorizedChecklist(storageKey: string, categories: { id: string; items: ChecklistItem[] }[]) {
  const [allCategories, setAllCategories] = useLocalStorage(storageKey, categories)

  const toggleItem = useCallback((categoryId: string, itemId: string) => {
    setAllCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
      )
    )
  }, [setAllCategories])

  const allItems = allCategories.flatMap((c) => c.items)
  const completedCount = allItems.filter((i) => i.completed).length
  const total = allItems.length
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100)

  return { categories: allCategories, toggleItem, completedCount, total, percent }
}

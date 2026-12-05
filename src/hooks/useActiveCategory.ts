import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Tracks the active menu category on scroll and provides smooth scrolling
 * when a category navigation pill is clicked.
 */
export function useActiveCategory(categoryIds: string[], stickyOffset = 132) {
  const [selectedId, setSelectedId] = useState<string>(categoryIds[0] ?? '')
  const manualScrollLockUntil = useRef<number>(0)

  const activeCategoryId =
    categoryIds.includes(selectedId) ? selectedId : (categoryIds[0] ?? '')

  useEffect(() => {
    if (categoryIds.length === 0) return

    const elements = categoryIds
      .map((id) => document.getElementById(`category-${id}`))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollLockUntil.current) return

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          )

        if (visible.length > 0) {
          const id = visible[0].target.id.replace(/^category-/, '')
          if (id) {
            setSelectedId(id)
          }
        }
      },
      {
        rootMargin: `-${stickyOffset}px 0px -60% 0px`,
        threshold: [0, 0.1, 0.25],
      },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [categoryIds, stickyOffset])

  const scrollToCategory = useCallback(
    (categoryId: string) => {
      setSelectedId(categoryId)
      manualScrollLockUntil.current = Date.now() + 700

      const target = document.getElementById(`category-${categoryId}`)
      if (!target) return

      const top =
        target.getBoundingClientRect().top + window.scrollY - stickyOffset + 8

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      })
    },
    [stickyOffset],
  )

  return {
    activeCategoryId,
    scrollToCategory,
  }
}

import { useEffect, useState } from 'react'

/**
 * Observes section elements and returns the currently active section ID.
 * @param {string[]} sectionIds
 * @param {string} defaultId
 * @returns {string}
 */
export function useScrollSpy(sectionIds, defaultId = 'home') {
  const [activeId, setActiveId] = useState(defaultId)

  useEffect(() => {
    if (!sectionIds || sectionIds.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

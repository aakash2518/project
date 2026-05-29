import { useRef, useEffect, useState } from 'react'
import ProjectCard from './ProjectCard'

export default function ProjectRow({ title, projects, activeId, onSelect }) {
  const rowRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const checkScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current
      setShowLeftArrow(scrollLeft > 5)
      // Use a tolerance of 5px for sub-pixel calculations
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5)
    }
  }

  useEffect(() => {
    const el = rowRef.current
    if (el) {
      el.addEventListener('scroll', checkScroll)
      // Check initial state
      checkScroll()
      // Also listen to resize
      window.addEventListener('resize', checkScroll)
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [projects])

  const scroll = (direction) => {
    if (rowRef.current) {
      const { clientWidth } = rowRef.current
      // Scroll by 60% of row width for clean UX
      const scrollAmount = direction === 'left' ? -clientWidth * 0.6 : clientWidth * 0.6
      rowRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  if (!projects || !projects.length) return null

  return (
    <div className="project-row-container">
      <h2 className="project-row-title">{title}</h2>
      <div className="project-row-wrapper">
        {showLeftArrow && (
          <button
            type="button"
            className="row-arrow row-arrow--left"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            <ChevronLeftIcon />
          </button>
        )}

        <div className="project-row" ref={rowRef}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isActive={project.id === activeId}
              onSelect={onSelect}
            />
          ))}
        </div>

        {showRightArrow && (
          <button
            type="button"
            className="row-arrow row-arrow--right"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            <ChevronRightIcon />
          </button>
        )}
      </div>
    </div>
  )
}

function ChevronLeftIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

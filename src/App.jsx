import { useState, useMemo, useEffect } from 'react'
import Navbar from './components/Navbar'
import ProjectRow from './components/ProjectRow'
import { projects } from './data/projects'

export default function App() {
  const [activeId, setActiveId] = useState(projects[0].id)
  
  // Custom 'My List' stored in localStorage
  const [myList, setMyList] = useState(() => {
    try {
      const saved = localStorage.getItem('myList')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('myList', JSON.stringify(myList))
  }, [myList])

  // Get active project details
  const activeProject = useMemo(() => {
    return projects.find((p) => p.id === activeId) || projects[0]
  }, [activeId])

  const toggleMyList = (id) => {
    setMyList((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="app-v2">
      {/* Fullscreen Background Banner */}
      <div className="fullscreen-banner" style={{ '--backdrop': `url(${activeProject.backdrop})` }}>
        <div className="banner-vignette" />
      </div>

      <Navbar />

      {/* Viewport Content Wrapper */}
      <div className="app-content">
        <div className="banner-info">
          <div className="hero-banner__badges">
            <span className="hero-banner__match">{activeProject.matchRate}% Match</span>
            <span className="hero-banner__year">{activeProject.year}</span>
            <span className="hero-banner__rating">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {activeProject.rating.toFixed(1)}
            </span>
            <span className="hero-banner__category-badge">{activeProject.tag}</span>
          </div>

          <h1 className="hero-banner__title">{activeProject.title}</h1>
          <p className="hero-banner__meta-tech">{activeProject.meta}</p>
          <p className="hero-banner__description">{activeProject.description}</p>

          <div className="hero-banner__actions">
            <a
              href={activeProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn--play"
            >
              <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </a>
            
            <button
              type="button"
              className={`hero-btn hero-btn--circle ${myList.includes(activeProject.id) ? 'hero-btn--circle-active' : ''}`}
              onClick={() => toggleMyList(activeProject.id)}
              title={myList.includes(activeProject.id) ? 'Remove from My List' : 'Add to My List'}
            >
              {myList.includes(activeProject.id) ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn--info"
            >
              <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        <div className="bottom-row-section">
          <ProjectRow
            title="MY LIST"
            projects={projects}
            activeId={activeId}
            onSelect={setActiveId}
          />
        </div>
      </div>
    </div>
  )
}

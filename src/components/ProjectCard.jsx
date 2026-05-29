export default function ProjectCard({ project, isActive, onSelect }) {
  return (
    <button
      type="button"
      className={`project-card-v2 ${isActive ? 'project-card-v2--active' : ''}`}
      onClick={() => onSelect(project.id)}
      aria-label={`View ${project.title}`}
      aria-current={isActive ? 'true' : undefined}
    >
      <div className="project-card-v2__inner">
        <img
          src={project.image}
          alt={project.title}
          className="project-card-v2__image"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.style.background = project.gradient
          }}
        />
        <div className="project-card-v2__overlay" />
        
        <div className="project-card-v2__hover-info">
          <div className="project-card-v2__badges">
            <span className="rating-badge-v2">
              <StarIcon />
              {project.rating.toFixed(1)}
            </span>
            <span className="match-badge-v2">
              {project.matchRate}% Match
            </span>
          </div>
          
          <h3 className="project-card-v2__title">{project.title}</h3>
          <p className="project-card-v2__meta">{project.meta}</p>
        </div>
      </div>
    </button>
  )
}

function StarIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

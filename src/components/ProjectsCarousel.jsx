import { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';

const CARD_WIDTH = 300;
const AUTO_PLAY_MS = 2200;

function ProjectCardContent({ project }) {
  return (
    <>
      <div className="project-img-wrap">
        <img src={project.image} alt={project.title} loading="lazy" />
        <span className="project-num">{project.num}</span>
      </div>

      <div className="project-body">
        <span className="project-cat">{project.category}</span>
        <h3 className="project-name">{project.title}</h3>
        <p className="project-desc">{project.shortDesc}</p>

        <div className="project-tags">
          {project.cardTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-actions" onClick={(e) => e.stopPropagation()}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn primary"
            >
              Live Demo <i className="bi bi-arrow-up-right" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-btn ${project.liveUrl ? 'ghost' : 'primary'}`}
          >
            GitHub <i className="bi bi-arrow-up-right" />
          </a>
        </div>
      </div>
    </>
  );
}

export default function ProjectsCarousel({
  projects = PROJECTS,
  activeFilter,
  onChangeFilter,
  isPausedByModal,
  onSelectProject,
}) {
  const [viewMode, setViewMode] = useState('helix'); // 'helix' | 'grid'
  const [currentAngle, setCurrentAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);

  const filterCounts = useMemo(() => {
    const counts = { all: PROJECTS.length };
    PROJECT_FILTERS.forEach((f) => {
      if (f.id !== 'all') {
        counts[f.id] = PROJECTS.filter((p) => p.categories.includes(f.id)).length;
      }
    });
    return counts;
  }, []);

  const itemCount = projects.length;
  const isCarousel = viewMode === 'helix' && itemCount >= 3;
  const angleStep = isCarousel ? 360 / itemCount : 0;
  const radius = isCarousel
    ? Math.max(220, Math.round(CARD_WIDTH / (2 * Math.tan(Math.PI / itemCount)) + 23))
    : 0;

  const activeSlideIndex = useMemo(() => {
    if (!isCarousel || itemCount === 0) return 0;
    const raw = Math.round(-currentAngle / angleStep);
    return ((raw % itemCount) + itemCount) % itemCount;
  }, [angleStep, currentAngle, isCarousel, itemCount]);

  useEffect(() => {
    setCurrentAngle(0);
  }, [activeFilter, viewMode]);

  useEffect(() => {
    if (!isCarousel || isHovered || isDragging || isPausedByModal) return;

    const timerId = window.setInterval(() => {
      setCurrentAngle((prev) => prev - angleStep);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timerId);
  }, [angleStep, isCarousel, isHovered, isDragging, isPausedByModal]);

  useEffect(() => {
    function handleMouseUp() {
      setIsDragging(false);
    }

    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  function rotateBy(deg) {
    setCurrentAngle((prev) => prev + deg);
  }

  function jumpToSlide(targetIdx) {
    if (!isCarousel) return;
    const diff =
      ((targetIdx - activeSlideIndex + itemCount + Math.floor(itemCount / 2)) % itemCount) -
      Math.floor(itemCount / 2);
    rotateBy(-diff * angleStep);
  }

  function handleMouseMove(e) {
    if (!isCarousel || !isDragging) return;
    const deltaX = e.clientX - startXRef.current;
    if (Math.abs(deltaX) > 40) {
      rotateBy(deltaX > 0 ? angleStep : -angleStep);
      startXRef.current = e.clientX;
    }
  }

  function handleTouchEnd(e) {
    if (!isCarousel) return;
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - startXRef.current;
    if (Math.abs(deltaX) > 40) {
      rotateBy(deltaX > 0 ? angleStep : -angleStep);
    }
    setIsDragging(false);
  }

  const showFlatGrid = viewMode === 'grid' || itemCount <= 2;

  return (
    <section id="projects">
      <div className="container-fluid p-0">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <h2 className="section-title line-mask mb-0">
            <span>Featured Projects</span>
          </h2>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
              {PROJECT_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  className={`filter-pill${activeFilter === filter.id ? ' active' : ''}`}
                  onClick={() => onChangeFilter(filter.id)}
                >
                  {filter.label}
                  <span className="filter-pill-count">{filterCounts[filter.id]}</span>
                </button>
              ))}
            </div>

            {itemCount >= 3 && (
              <div className="filter-pills view-toggle-group" role="group" aria-label="Switch project view">
                <button
                  type="button"
                  className={`filter-pill${viewMode === 'helix' ? ' active' : ''}`}
                  aria-label="3D Carousel view"
                  title="3D Carousel view"
                  onClick={() => setViewMode('helix')}
                >
                  <i className="bi bi-boxes" />
                </button>
                <button
                  type="button"
                  className={`filter-pill${viewMode === 'grid' ? ' active' : ''}`}
                  aria-label="Grid view"
                  title="Grid view"
                  onClick={() => setViewMode('grid')}
                >
                  <i className="bi bi-grid-3x3-gap" />
                </button>
              </div>
            )}
          </div>
        </div>

        {showFlatGrid ? (
          <div className={`row g-4 mt-1${itemCount <= 2 ? ' justify-content-center' : ''}`}>
            {projects.map((project) => (
              <div
                key={project.id}
                className={itemCount <= 2 ? 'col-md-6 col-xl-5' : 'col-md-6 col-xl-4'}
              >
                <article
                  className="project-card project-grid-card h-100"
                  onClick={() => onSelectProject(project)}
                >
                  <ProjectCardContent project={project} />
                </article>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div
              className="helix-viewport visible"
              id="helixViewport"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onMouseDown={(e) => {
                setIsDragging(true);
                startXRef.current = e.clientX;
              }}
              onMouseMove={handleMouseMove}
              onTouchStart={(e) => {
                setIsDragging(true);
                startXRef.current = e.touches[0].clientX;
              }}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="helix-cylinder"
                id="helixCylinder"
                style={{ transform: `rotateY(${currentAngle}deg)` }}
              >
                {projects.map((project, index) => (
                  <article
                    key={project.id}
                    className={`helix-item project-card${
                      index === activeSlideIndex ? ' is-front' : ''
                    }`}
                    style={{
                      transform: `rotateY(${index * angleStep}deg) translateZ(${radius}px)`,
                    }}
                    onClick={() => onSelectProject(project)}
                  >
                    <ProjectCardContent project={project} />
                  </article>
                ))}
              </div>
            </div>

            <div className="helix-controls d-flex justify-content-center align-items-center gap-3">
              <button
                type="button"
                className="btn-helix-nav"
                id="prevBtn"
                aria-label="Previous project"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => rotateBy(angleStep)}
              >
                <i className="bi bi-chevron-left" />
              </button>

              <div className="helix-dots" aria-label="Carousel slide indicators">
                {projects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    className={`helix-dot${idx === activeSlideIndex ? ' active' : ''}`}
                    aria-label={`Show ${project.title}`}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onClick={() => jumpToSlide(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="btn-helix-nav"
                id="nextBtn"
                aria-label="Next project"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => rotateBy(-angleStep)}
              >
                <i className="bi bi-chevron-right" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

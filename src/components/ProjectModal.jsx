import { useEffect } from 'react';
import Modal from './Modal';
import { PROJECTS } from '../data/projects';

const CATEGORY_LABELS = {
  frontend: 'Frontend',
  fullstack: 'Full-Stack',
  mern: 'MERN Stack',
};

export default function ProjectModal({ project, projects = PROJECTS, onSelectProject, onClose }) {
  const list = projects.length > 0 ? projects : PROJECTS;
  const currentIndex = project ? list.findIndex((p) => p.id === project.id) : -1;
  const canPage = Boolean(onSelectProject) && list.length > 1 && currentIndex >= 0;

  function stepProject(delta) {
    if (!canPage) return;
    const nextIdx = (currentIndex + delta + list.length) % list.length;
    onSelectProject(list[nextIdx]);
  }

  useEffect(() => {
    if (!project || !canPage) return;

    function handleArrowNav(e) {
      if (e.key === 'ArrowLeft') stepProject(-1);
      if (e.key === 'ArrowRight') stepProject(1);
    }

    window.addEventListener('keydown', handleArrowNav);
    return () => window.removeEventListener('keydown', handleArrowNav);
  }, [project, currentIndex, list.length]);

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      sizeClass="modal-lg"
      wrapperClass="project-popup-modal"
    >
      {project && (
        <div className="project-modal-shell">
          <div className="project-modal-hero">
            <img src={project.image} alt={project.title} />
            <div className="project-modal-hero-scrim" aria-hidden="true" />

            <span className="project-modal-badge">{project.modalBadge}</span>

            <button
              type="button"
              className="project-modal-close"
              aria-label="Close modal"
              onClick={onClose}
            >
              <i className="bi bi-x-lg" />
            </button>
          </div>

          <div className="project-modal-body">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <span className="project-cat mb-0">{project.category}</span>

              {project.categories?.length > 0 && (
                <div className="d-flex flex-wrap gap-1">
                  {project.categories.map((cat) => (
                    <span key={cat} className="project-track-chip">
                      {CATEGORY_LABELS[cat] ?? cat}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <h3 className="project-modal-title">{project.title}</h3>
            <p className="project-modal-desc">{project.fullDesc}</p>

            {project.highlights?.length > 0 && (
              <ul className="project-modal-highlights">
                {project.highlights.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            )}

            {project.demoNote && (
              <div className="project-modal-demo-note">
                <i className="bi bi-lightning-charge-fill text-terracotta" />
                <span>{project.demoNote}</span>
              </div>
            )}

            <div className="project-modal-stack">
              <span className="project-modal-label">Tech Stack</span>
              <div className="project-tags mb-0">
                {project.modalTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="project-modal-footer">
              <div className="project-modal-actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-terracotta px-4 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <span>Live Demo</span>
                    <i className="bi bi-arrow-up-right" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${
                    project.liveUrl ? 'btn-outline-warm' : 'btn-terracotta'
                  } px-4 py-2 d-inline-flex align-items-center justify-content-center gap-2`}
                >
                  <i className="bi bi-github" />
                  <span>View Code</span>
                </a>
              </div>

              {canPage && (
                <div className="project-modal-pager" aria-label="Browse projects">
                  <button
                    type="button"
                    className="modal-pager-btn"
                    aria-label="Previous project"
                    title="Previous project (Left arrow)"
                    onClick={() => stepProject(-1)}
                  >
                    <i className="bi bi-chevron-left" />
                  </button>
                  <span className="modal-pager-count">
                    {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(list.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className="modal-pager-btn"
                    aria-label="Next project"
                    title="Next project (Right arrow)"
                    onClick={() => stepProject(1)}
                  >
                    <i className="bi bi-chevron-right" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

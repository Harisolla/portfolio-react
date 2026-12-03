import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

const HERO_HIGHLIGHTS = [
  { value: `${String(PROJECTS.length).padStart(2, '0')}+`, label: 'Featured Projects' },
  { value: '8.98', label: 'B.Tech CSE CGPA' },
  { value: 'Tooclarity', label: 'Software Intern' },
  { value: '200+', label: 'Hackathon Attendees' },
];

const CORE_STACK = ['React.js', 'Redux Toolkit', 'MERN Stack', 'Django'];

export default function Hero({ onOpenResume, onSelectProject }) {
  const featuredPicks = PROJECTS.slice(0, 2);

  return (
    <section id="hero" className="d-flex align-items-center min-vh-100">
      <div className="container-fluid p-0">
        <div className="row g-4 align-items-center">
          <div className="col-xl-7 col-lg-12">
            <span className="badge badge-warm mb-3 reveal-hero" style={{ '--d': '0.1s' }}>
              <span className="status-dot-pulse me-2" aria-hidden="true" />
              {PROFILE.status}
            </span>

            <h1 className="display-3 fw-bold hero-title mb-2 line-mask">
              <span style={{ '--d': '0.25s' }}>{PROFILE.name}</span>
            </h1>

            <p className="fs-3 hero-subtitle mb-3 reveal-hero" style={{ '--d': '0.4s' }}>
              Engineering <span className="text-terracotta fw-bold">scalable web systems</span>{' '}
              &amp; refined interfaces.
            </p>

            <div className="hero-stack-strip mb-3 reveal-hero" style={{ '--d': '0.48s' }}>
              {CORE_STACK.map((tech) => (
                <span key={tech} className="hero-stack-item">
                  {tech}
                </span>
              ))}
            </div>

            <p
              className="hero-description mb-4 fs-5 reveal-hero"
              style={{ '--d': '0.55s' }}
            >
              {PROFILE.heroDescription}
            </p>

            <div className="d-flex gap-3 flex-wrap reveal-hero" style={{ '--d': '0.7s' }}>
              <a href="#projects" className="btn btn-terracotta px-4 py-2 d-inline-flex align-items-center gap-2">
                <span>Explore Projects</span>
                <i className="bi bi-arrow-right" />
              </a>
              <a href="#experience" className="btn btn-outline-warm px-4 py-2">
                Experience
              </a>
              <a href="#contact" className="btn btn-outline-warm px-4 py-2 d-inline-flex align-items-center gap-1">
                <span>Get in Touch</span>
                <i className="bi bi-arrow-up-right" />
              </a>
            </div>

            <div className="hero-highlights mt-5 reveal-hero" style={{ '--d': '0.85s' }}>
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="hero-stat-item">
                  <span className="hero-stat-value">{item.value}</span>
                  <span className="hero-stat-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-xl-5 col-lg-12 mt-4 mt-xl-0 reveal-hero" style={{ '--d': '0.65s' }}>
            <aside className="card-warm hero-spotlight-card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-warm-subtle">
                <span className="hero-spotlight-eyebrow">At a Glance</span>
                <span className="hero-spotlight-loc">
                  <i className="bi bi-geo-alt me-1" />
                  Pune, India
                </span>
              </div>

              <div className="hero-spotlight-block mb-3">
                <div className="hero-spotlight-kicker">Latest Experience</div>
                <div className="d-flex justify-content-between align-items-baseline gap-2">
                  <strong className="text-espresso">Software Developer Intern</strong>
                  <span className="hero-spotlight-meta">Dec 2025 – Jan 2026</span>
                </div>
                <div className="small text-muted">
                  Tooclarity &bull; React.js, Redux Toolkit, REST APIs
                </div>
              </div>

              <div className="hero-spotlight-block mb-3">
                <div className="hero-spotlight-kicker mb-2">Flagship Builds</div>
                <div className="d-flex flex-column gap-2">
                  {featuredPicks.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      className="hero-pick-row"
                      onClick={() => onSelectProject?.(proj)}
                    >
                      <span className="hero-pick-num">{proj.num}</span>
                      <span className="text-start flex-grow-1 min-w-0">
                        <span className="d-block fw-semibold text-espresso">{proj.title}</span>
                        <span className="d-block small text-muted text-truncate">
                          {proj.category}
                        </span>
                      </span>
                      <i className="bi bi-arrow-up-right text-terracotta" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-top border-warm-subtle d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-warm flex-fill"
                  onClick={() => onOpenResume('frontend')}
                >
                  <i className="bi bi-file-earmark-text me-1" />
                  Frontend CV
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-terracotta flex-fill"
                  onClick={() => onOpenResume('fullstack')}
                >
                  <i className="bi bi-file-earmark-code me-1" />
                  Full-Stack CV
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

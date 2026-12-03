import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const ENGINEERING_PILLARS = [
  {
    num: '01',
    icon: 'bi bi-window-sidebar',
    title: 'Frontend Craft',
    detail:
      'Translating wireframes into reusable, responsive React components, cohesive theme tokens, and tactile motion.',
  },
  {
    num: '02',
    icon: 'bi bi-diagram-2',
    title: 'Clean State & APIs',
    detail:
      'Predictable multi-step flows with Redux Toolkit or Context + useReducer, paired with resilient REST API integration.',
  },
  {
    num: '03',
    icon: 'bi bi-layers',
    title: 'End-to-End Ownership',
    detail:
      'Architecting MERN and Django backends with JWT auth, clean data schemas, and production deployments on Vercel & Render.',
  },
];

export default function About() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="about">
      <div className="container-fluid p-0">
        <h2 className="section-title line-mask">
          <span>About Me</span>
        </h2>

        <div className="row g-4 align-items-center">
          <div className="col-xl-7 col-lg-12">
            <h3 className="lead-heading fw-bold text-espresso mb-3 reveal">
              Software Developer passionate about building{' '}
              <em className="accent">scalable, user-centric</em> web systems.
            </h3>

            <blockquote className="about-quote reveal">
              <i className="bi bi-quote" />
              <p>
                <span className="w-reveal" style={{ '--d': '0.05s' }}>
                  Engineered with precision
                </span>{' '}
                <span className="w-reveal" style={{ '--d': '0.15s' }}>
                  at the backend,
                </span>{' '}
                <span className="w-reveal" style={{ '--d': '0.25s' }}>
                  polished with purpose
                </span>{' '}
                <span className="w-reveal" style={{ '--d': '0.35s' }}>
                  at the frontend.
                </span>
              </p>
            </blockquote>

            <p className="about-bio reveal mb-3">
              I&apos;m a B.Tech Computer Science graduate (May 2026) from{' '}
              <strong>RGUKT, Srikakulam</strong> who builds at the intersection of sharp UI craft
              and reliable systems—turning ideas into fast, maintainable web products with{' '}
              <strong>React.js</strong>, <strong>Next.js</strong>, the <strong>MERN stack</strong>
              , and <strong>Django</strong>.
            </p>

            <p className="about-bio reveal mb-0">
              What excites me most is sweating the details users feel—
              <strong>responsive design systems</strong>, tactile micro-interactions, and{' '}
              <strong>snappy frontend performance</strong>—paired with clean RESTful APIs, solid
              authentication flows, and codebases any engineering team can ship on day one.
            </p>
          </div>

          <div className="col-xl-5 col-lg-12">
            <aside className="card-warm about-pillars-card visible p-4">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-warm-subtle">
                <span className="hero-spotlight-eyebrow">How I Build</span>
                <span className="hero-spotlight-loc">
                  <i className="bi bi-geo-alt me-1" />
                  Pune, India
                </span>
              </div>

              <div className="d-flex flex-column gap-3 mb-3">
                {ENGINEERING_PILLARS.map((pillar) => (
                  <div key={pillar.num} className="about-pillar-item">
                    <span className="about-pillar-num">{pillar.num}</span>
                    <div className="min-w-0">
                      <h6 className="fw-bold text-espresso mb-1">
                        <i className={`${pillar.icon} text-terracotta me-2`} />
                        {pillar.title}
                      </h6>
                      <p className="small text-muted mb-0 lh-base">{pillar.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-top border-warm-subtle d-flex flex-wrap justify-content-between align-items-center gap-2">
                <a href={`mailto:${PROFILE.email}`} className="contact-inline-link small fw-semibold">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className={`copy-chip-btn${copied ? ' copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  <i className={`bi ${copied ? 'bi-check2' : 'bi-copy'}`} />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

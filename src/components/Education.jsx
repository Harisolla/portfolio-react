import { EDUCATION } from '../data/education';

export default function Education() {
  return (
    <section id="education">
      <div className="container-fluid p-0">
        <h2 className="section-title line-mask">
          <span>Education</span>
        </h2>

        <div className="row g-4">
          {EDUCATION.map((item) => (
            <div key={item.id} className="col-md-4">
              <article className="card-warm education-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                    <span className="badge badge-tag">{item.period}</span>
                    <span className="edu-icon-badge" aria-hidden="true">
                      <i className={item.icon} />
                    </span>
                  </div>
                  <span className="edu-level-label d-block mb-1">{item.level}</span>
                  <h5 className="fw-bold text-espresso mb-2">{item.degree}</h5>
                  <p className="text-muted small mb-0">
                    <i className="bi bi-building me-1 text-terracotta" />
                    {item.institution}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-top border-warm-subtle">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="text-terracotta fw-bold fs-5">{item.score}</span>
                  </div>
                  <div className="progress-warm">
                    <div className="progress-bar-warm" style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

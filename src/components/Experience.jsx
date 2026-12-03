import { CERTIFICATIONS, WORK_EXPERIENCE } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container-fluid p-0">
        <h2 className="section-title line-mask">
          <span>Experience &amp; Certifications</span>
        </h2>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-7">
            <h4 className="fw-bold mb-3 text-espresso">
              <i className="bi bi-briefcase-fill text-terracotta me-2" />
              Work Experience
            </h4>

            <div className="experience-timeline">
              {WORK_EXPERIENCE.map((job) => (
                <article key={job.id} className="card-warm experience-card p-4">
                  <div className="d-flex justify-content-between flex-wrap align-items-start gap-2 mb-2">
                    <div>
                      <h5 className="fw-bold text-espresso mb-1">{job.role}</h5>
                      <p className="text-terracotta fw-semibold small mb-0">
                        {job.company} &bull; {job.location}
                      </p>
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                      <span className="badge badge-tag">{job.period}</span>
                      {job.certificateUrl && (
                        <a
                          href={job.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-link-pill"
                        >
                          <i className="bi bi-award" /> Certificate{' '}
                          <i className="bi bi-arrow-up-right" />
                        </a>
                      )}
                    </div>
                  </div>

                  <ul className="experience-bullets text-muted small mt-3 mb-3">
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  {job.tech?.length > 0 && (
                    <div className="project-tags mb-0">
                      {job.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div className="col-lg-5">
            <h4 className="fw-bold mb-3 text-espresso">
              <i className="bi bi-patch-check-fill text-terracotta me-2" />
              Certifications &amp; Leadership
            </h4>

            <div className="d-flex flex-column gap-3">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.id} className="card-warm cert-card p-3">
                  <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
                    <span className="badge badge-tag">{cert.badge}</span>
                    {cert.certificateUrl && (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-link-pill"
                      >
                        Certificate <i className="bi bi-arrow-up-right" />
                      </a>
                    )}
                  </div>
                  <h6 className="fw-bold text-espresso mb-1">{cert.title}</h6>
                  <p className="text-muted small mb-0">{cert.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

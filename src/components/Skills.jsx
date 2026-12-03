import { FOCUS_BY_TRACK, SKILL_FILTERS, SKILLS_BY_TRACK } from '../data/skills';

function SkillCard({ skill }) {
  return (
    <div className="col-md-6">
      <article className="card-warm skill-card-modern visible p-4 h-100 d-flex flex-column justify-content-between">
        <div>
          <div className="d-flex align-items-center gap-3 mb-3">
            <div className="skill-icon-box">
              <i className={skill.icon} />
            </div>
            <h5 className="fw-bold text-espresso mb-0">{skill.title}</h5>
          </div>

          <div className="skill-tags-wrap mb-3">
            {skill.tags.map((tag) => (
              <span key={tag} className="skill-tag-chip">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="skill-used-in pt-2 border-top border-warm-subtle">
          <span className="skill-used-label">Applied in:</span>{' '}
          <span className="text-muted">{skill.usedIn}</span>
        </div>
      </article>
    </div>
  );
}

export default function Skills({ activeTrack, onChangeTrack }) {
  const skills = SKILLS_BY_TRACK[activeTrack] ?? SKILLS_BY_TRACK.all;
  const focus = FOCUS_BY_TRACK[activeTrack] ?? FOCUS_BY_TRACK.all;

  return (
    <section id="skills">
      <div className="container-fluid p-0">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-3">
          <div>
            <h2 className="section-title line-mask mb-2">
              <span>Technical Skills</span>
            </h2>
            <p className="text-muted mb-0 reveal">
              Core competencies and tech stacks categorized across development layers.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter skills by track">
            {SKILL_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeTrack === filter.id}
                className={`filter-pill${activeTrack === filter.id ? ' active' : ''}`}
                onClick={() => onChangeTrack(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-3 mt-1">
          {skills.map((skill) => (
            <SkillCard key={`${activeTrack}-${skill.id}`} skill={skill} />
          ))}
        </div>

        <div className="skills-focus-block mt-4 pt-3">
          <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-3">
            <h5 className="fw-bold text-espresso mb-0">
              <i className="bi bi-compass text-terracotta me-2" />
              {focus.heading}
            </h5>
            <span className="small text-muted">{focus.subtitle}</span>
          </div>

          <div className="row g-3">
            {focus.items.map((item) => (
              <div key={`${activeTrack}-${item.id}`} className="col-sm-6 col-xl-3">
                <div className="card-warm focus-strip-card visible p-3 h-100">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className={`${item.icon} text-terracotta`} />
                    <h6 className="fw-bold text-espresso mb-0">{item.title}</h6>
                  </div>
                  <p className="small text-muted mb-0 lh-base">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

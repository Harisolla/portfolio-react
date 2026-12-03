import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useTheme } from '../context/ThemeContext';

export default function Sidebar({ onOpenResume }) {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const sidebarRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll('section');
      let currentId = 'hero';
      sections.forEach((section) => {
        const top = section.offsetTop - 150;
        if (window.pageYOffset >= top) {
          currentId = section.getAttribute('id') || currentId;
        }
      });
      setActiveSection(currentId);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (window.innerWidth > 991 || !sidebarOpen) return;
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target)
      ) {
        setSidebarOpen(false);
      }
    }

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [sidebarOpen]);

  function handleNavClick(e, sectionId) {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (window.innerWidth <= 991) {
      setSidebarOpen(false);
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="mobile-nav-toggle d-lg-none"
        id="mobileToggle"
        aria-label="Open navigation"
        onClick={(e) => {
          e.stopPropagation();
          setSidebarOpen(true);
        }}
      >
        <i className="bi bi-list" />
      </button>

      <aside id="sidebar" ref={sidebarRef} className={sidebarOpen ? 'active' : ''}>
        <button
          type="button"
          className="theme-icon-btn"
          id="themeToggle"
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          onClick={toggleTheme}
        >
          <i
            className={theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill'}
            id="themeIcon"
          />
        </button>

        <button
          type="button"
          className="sidebar-close-btn d-lg-none"
          id="sidebarCloseBtn"
          aria-label="Close sidebar"
          onClick={(e) => {
            e.stopPropagation();
            setSidebarOpen(false);
          }}
        >
          <i className="bi bi-arrow-left" />
        </button>

        <div className="sidebar-content">
          <div className="text-center">
            <div className="profile-avatar-wrap">
              <img src={PROFILE.profileImage} alt={PROFILE.name} className="profile-img" />
              <span className="profile-status-dot" title={PROFILE.status} aria-hidden="true" />
            </div>
            <h2 className="profile-name" style={{ whiteSpace: 'nowrap' }}>
              {PROFILE.name}
            </h2>
            <p className="profile-subtitle">{PROFILE.role}</p>

            <div className="sidebar-section-block mt-3">
              <div className="sidebar-section-label">Resume</div>
              <div className="sidebar-resume-group" aria-label="View Resume Versions">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-warm flex-fill"
                  onClick={() => onOpenResume('frontend')}
                >
                  <i className="bi bi-file-earmark-text me-1" />
                  Frontend
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-warm flex-fill"
                  onClick={() => onOpenResume('fullstack')}
                >
                  <i className="bi bi-file-earmark-code me-1" />
                  Full-Stack
                </button>
              </div>
            </div>
          </div>

          <ul className="nav-menu">
            {PROFILE.navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link${activeSection === item.id ? ' active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  <i className={item.icon} /> <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-footer text-center">
          <div className="social-links d-flex justify-content-center gap-2 mb-2">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? '_blank' : undefined}
                rel={s.external ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
          <small>
            &copy; 2026 {PROFILE.name}
          </small>
        </div>
      </aside>
    </>
  );
}

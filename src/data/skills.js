export const SKILL_FILTERS = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full-Stack' },
];

export const SKILLS_BY_TRACK = {
  all: [
    {
      id: 'programming',
      icon: 'bi bi-code-slash',
      title: 'Programming',
      tags: ['C++', 'Python', 'Java', 'JavaScript (ES6+)', 'TypeScript'],
      usedIn: 'Orbit, Nexora, AlgoVision, QRENTRY',
    },
    {
      id: 'web',
      icon: 'bi bi-layers-fill',
      title: 'Frontend & UI',
      tags: ['React.js 19', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap 5', 'Vite'],
      usedIn: 'Orbit, Nexora, Aura Studio, Tooclarity',
    },
    {
      id: 'databases',
      icon: 'bi bi-database-fill-gear',
      title: 'Backend & Databases',
      tags: ['Node.js', 'Express', 'Django', 'DRF', 'REST APIs', 'MongoDB', 'PostgreSQL', 'MySQL'],
      usedIn: 'QRENTRY, QAuth, EduSphere (LMS)',
    },
    {
      id: 'core-cs',
      icon: 'bi bi-diagram-3-fill',
      title: 'Core CS',
      tags: ['Data Structures', 'Algorithms', 'DBMS', 'OS', 'OOPS', 'SDLC'],
      usedIn: 'AlgoVision, Browser-OS, NPTEL',
    },
  ],
  frontend: [
    {
      id: 'fe-languages',
      icon: 'bi bi-code-slash',
      title: 'Programming Languages',
      tags: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'TypeScript', 'C++', 'Python'],
      usedIn: 'Orbit, Nexora, Browser-OS, AlgoVision',
    },
    {
      id: 'fe-frameworks',
      icon: 'bi bi-layers-fill',
      title: 'Frameworks & Libraries',
      tags: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap 5'],
      usedIn: 'Tooclarity, Orbit, Nexora, Aura Studio',
    },
    {
      id: 'fe-performance',
      icon: 'bi bi-speedometer2',
      title: 'Web Performance & UI',
      tags: ['Responsive UI', 'React Hooks', 'Context API', 'Code Splitting', 'Lazy Loading'],
      usedIn: 'Orbit (35% faster load), Nexora',
    },
    {
      id: 'fe-tooling',
      icon: 'bi bi-tools',
      title: 'Motion, Tooling & APIs',
      tags: ['Vite', 'GSAP 3', 'Framer Motion', '@dnd-kit', 'RESTful APIs', 'Git'],
      usedIn: 'Nexora, Orbit, Tooclarity',
    },
  ],
  fullstack: [
    {
      id: 'fs-languages',
      icon: 'bi bi-code-slash',
      title: 'Programming',
      tags: ['C++', 'Python', 'JavaScript', 'TypeScript'],
      usedIn: 'QRENTRY, QAuth, EduSphere',
    },
    {
      id: 'fs-web',
      icon: 'bi bi-layers-fill',
      title: 'Web Technologies',
      tags: ['MERN Stack', 'Next.js', 'Redux Toolkit', 'Django', 'DRF', 'RESTful APIs'],
      usedIn: 'EduSphere, QAuth, Tooclarity',
    },
    {
      id: 'fs-databases',
      icon: 'bi bi-database-fill-gear',
      title: 'Databases & Auth',
      tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'JWT', 'Bcrypt'],
      usedIn: 'EduSphere, QAuth, QRENTRY',
    },
    {
      id: 'fs-core',
      icon: 'bi bi-diagram-3-fill',
      title: 'Core Subjects & Deploy',
      tags: ['DSA', 'OOPS', 'DBMS', 'OS', 'SDLC', 'Gunicorn', 'WhiteNoise'],
      usedIn: 'QRENTRY (Render), QAuth (Render)',
    },
  ],
};

const FRONTEND_INTERESTS = {
  heading: 'Frontend Interests & Craft',
  subtitle: 'Areas of UI engineering I enjoy exploring and applying in real builds.',
  items: [
    {
      id: 'design-systems',
      icon: 'bi bi-palette2',
      title: 'Design Systems & Theming',
      detail: 'Reusable component libraries, responsive grids, and cohesive dual-theme tokens.',
    },
    {
      id: 'motion',
      icon: 'bi bi-stars',
      title: 'Motion & Tactile UI',
      detail: 'Scroll reveals, page transitions, and drag-and-drop flows with GSAP, Motion & @dnd-kit.',
    },
    {
      id: 'state-ux',
      icon: 'bi bi-diagram-2',
      title: 'State & Async Flows',
      detail: 'Multi-step Redux Toolkit flows, Context + useReducer, and AbortController search.',
    },
    {
      id: 'perf-a11y',
      icon: 'bi bi-lightning-charge',
      title: 'Performance & Accessibility',
      detail: 'Route code-splitting, lazy loading, memoization, and reduced-motion support.',
    },
  ],
};

const FULLSTACK_FOCUS = {
  heading: 'Full-Stack Architecture Focus',
  subtitle: 'Backend and system design patterns applied across Django and MERN apps.',
  items: [
    {
      id: 'apis',
      icon: 'bi bi-hdd-network',
      title: 'RESTful APIs & Auth',
      detail: 'Protected endpoints with JWT middleware, DRF serializers, and Bcrypt hashing.',
    },
    {
      id: 'schemas',
      icon: 'bi bi-database-check',
      title: 'Data Modeling',
      detail: 'Nested MongoDB schemas for course hierarchies and relational PostgreSQL/SQLite models.',
    },
    {
      id: 'workflows',
      icon: 'bi bi-qr-code-scan',
      title: 'Automated Workflows',
      detail: 'Dynamic QR ticket validation, PDF ticket generation, and email confirmations.',
    },
    {
      id: 'deploy',
      icon: 'bi bi-cloud-check',
      title: 'Production Deployment',
      detail: 'Serving Django and React builds cleanly on Render (Gunicorn/WhiteNoise) and Vercel.',
    },
  ],
};

export const FOCUS_BY_TRACK = {
  all: FRONTEND_INTERESTS,
  frontend: FRONTEND_INTERESTS,
  fullstack: FULLSTACK_FOCUS,
};

import browserOsImg from '../assets/browser-os.jpg';
import algoVisionImg from '../assets/algovision.jpg';
import eduSphereImg from '../assets/edusphere.jpg';
import qrentryImg from '../assets/qrentry.jpg';
import qauthImg from '../assets/qauth.jpg';
import bookmarkLandingImg from '../assets/bookmark-landing.jpg';
import nexoraImg from '../assets/nexora-preview.jpg';
import auraStudioImg from '../assets/aurastudio-preview.jpg';
import orbitImg from '../assets/orbit-preview.jpg';

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'mern', label: 'MERN Stack' },
];

export const PROJECTS = [
  {
    id: 'orbit',
    num: '01',
    title: 'Orbit',
    category: 'Task & Workflow Studio',
    categories: ['frontend'],
    modalBadge: '01 • SaaS Workflow Studio',
    image: orbitImg,
    shortDesc:
      'High-velocity SaaS task management studio featuring drag-and-drop Kanban boards, calendar views, and sprint analytics.',
    fullDesc:
      'A high-velocity task management and workflow studio built with React 19 and Tailwind CSS v4, featuring isolated account workspaces, drag-and-drop boards, and real-time sprint telemetry.',
    highlights: [
      'Built drag-and-drop Kanban boards (@dnd-kit), sortable List, Calendar, and Activity views.',
      'Added sprint velocity & completion analytics with Recharts and 1-click CSV export.',
      'Improved rendering performance via code-splitting, lazy loading, and memoization, cutting initial load time by 35%.',
    ],
    demoNote: 'Click "Explore Demo Workspace" on the landing page for instant pre-populated access.',
    cardTags: ['React 19', 'Tailwind v4', '@dnd-kit', 'Recharts'],
    modalTags: ['React 19', 'Tailwind CSS v4', '@dnd-kit', 'Recharts', 'React Router'],
    liveUrl: 'https://orbit-alpha-liart.vercel.app/',
    githubUrl: 'https://github.com/Harisolla/Orbit',
  },
  {
    id: 'nexora',
    num: '02',
    title: 'Nexora',
    category: 'Luxury E-Commerce Frontend',
    categories: ['frontend'],
    modalBadge: '02 • Luxury E-Commerce',
    image: nexoraImg,
    shortDesc:
      'A minimal luxury e-commerce frontend crafted with React 19, Tailwind CSS v4, GSAP 3, and Framer Motion.',
    fullDesc:
      'A minimal luxury e-commerce platform inspired by Scandinavian architectural minimalism, combining editorial motion with a full client-side shopping flow.',
    highlights: [
      'Choreographed hero showcase and scroll reveals with GSAP 3, ScrollTrigger, and Framer Motion transitions.',
      'Implemented debounced spotlight search (400ms) with AbortController request cancellation and keyboard navigation.',
      'Managed slide-in cart drawer, persistent wishlist, and light/dark themes via Context API and useReducer.',
    ],
    demoNote: 'Use the 1-click demo credential autofill on the /login page to test auth flows.',
    cardTags: ['React 19', 'Tailwind v4', 'GSAP', 'Framer Motion'],
    modalTags: ['React 19', 'Vite', 'Tailwind CSS v4', 'GSAP 3', 'Framer Motion'],
    liveUrl: 'https://harisolla-nexora.vercel.app/',
    githubUrl: 'https://github.com/Harisolla/Nexora',
  },
  {
    id: 'qrentry',
    num: '03',
    title: 'QRENTRY',
    category: 'Event Ticketing System',
    categories: ['fullstack'],
    modalBadge: '03 • Django System',
    image: qrentryImg,
    shortDesc:
      'Event ticketing system with role-based access, automated QR generation, ticket validation, and PDF confirmations.',
    fullDesc:
      'A Django-powered event ticketing and attendance platform supporting participant bookings, organiser views, live QR ticket validation, and automated confirmations.',
    highlights: [
      'Implemented role-based access, dynamic QR generation, camera validation, and PDF ticket downloads.',
      'Built searchable, paginated event listings and organiser booking dashboards.',
      'Deployed on Render using Gunicorn and WhiteNoise for static asset serving.',
    ],
    cardTags: ['Python', 'Django', 'SQLite', 'Render'],
    modalTags: ['Python', 'Django', 'SQLite', 'Render', 'Gunicorn'],
    liveUrl: 'https://qrentry-1-4yfa.onrender.com/',
    githubUrl: 'https://github.com/Harisolla/QRENTRY',
  },
  {
    id: 'qauth',
    num: '04',
    title: 'QAuth',
    category: 'Quantum Authentication Platform',
    categories: ['fullstack'],
    modalBadge: '04 • Security',
    image: qauthImg,
    shortDesc:
      'Integrates multiple security layers into a single authentication platform with quantum-derived secrets.',
    fullDesc:
      'A full-stack authentication microservice combining multi-layer verification with quantum-derived encryption conditioning and behavioral risk evaluation.',
    highlights: [
      'Integrated multi-layer verification combining token validation with quantum-derived secrets.',
      'Built RESTful authentication endpoints with Django REST Framework, PostgreSQL, and Bcrypt.',
    ],
    cardTags: ['React', 'Django', 'DRF', 'PostgreSQL'],
    modalTags: ['React', 'Django', 'DRF', 'PostgreSQL', 'Bcrypt'],
    liveUrl: 'https://q-auth-platform.onrender.com/',
    githubUrl: 'https://github.com/Harisolla/QAuth',
  },
  {
    id: 'edusphere',
    num: '05',
    title: 'EduSphere (LMS)',
    category: 'MERN Stack Enterprise LMS',
    categories: ['mern'],
    modalBadge: '05 • MERN LMS',
    image: eduSphereImg,
    shortDesc:
      'Enterprise role-based learning platform with nested course schemas, JWT authentication, and analytics dashboards.',
    fullDesc:
      'A multi-tier MERN learning management system designed for role-based student and instructor workflows, secure API access, and structured curriculum management.',
    highlights: [
      'Architected a multi-tier MERN application with scalable nested MongoDB course schemas.',
      'Integrated JWT middleware for granular role-based access control and protected API endpoints.',
      'Built instructor dashboards and student progress tracking analytics across course modules.',
    ],
    cardTags: ['React', 'Node.js', 'Express', 'MongoDB'],
    modalTags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/Harisolla/MERN-Learning-Management-System',
  },
  {
    id: 'aura-studio',
    num: '06',
    title: 'Aura Studio',
    category: 'Curated Living Storefront',
    categories: ['frontend'],
    modalBadge: '06 • Storefront UI',
    image: auraStudioImg,
    shortDesc:
      'Scandinavian minimalist e-commerce storefront with live search, category filtering, wishlist, and slide-out cart.',
    fullDesc:
      'A curated lifestyle and home objects storefront designed with Scandinavian architectural restraint, rich filtering controls, and interactive shopping utilities.',
    highlights: [
      'Built live product search with quick-tag suggestions and scrollable category filters.',
      'Implemented persistent wishlist tracking, product grids, and an interactive shopping cart.',
    ],
    cardTags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    modalTags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    liveUrl: 'https://harisolla.github.io/AURA-STORE--Ecommerce-/',
    githubUrl: 'https://github.com/Harisolla/AURA-STORE--Ecommerce-',
  },
  {
    id: 'browser-os',
    num: '07',
    title: 'Browser-OS',
    category: 'OS Simulation & Architecture',
    categories: ['frontend'],
    modalBadge: '07 • OS Simulation',
    image: browserOsImg,
    shortDesc:
      'A web-based operating system interface inside the browser featuring window management, interactive desktop icons, and simulated file systems.',
    fullDesc:
      'A web-based desktop operating system interface built with vanilla JavaScript and DOM APIs, complete with draggable windows, dock navigation, and simulated storage.',
    highlights: [
      'Built draggable window management, taskbar dock controls, and interactive desktop icons.',
      'Implemented a client-side simulated file system hierarchy and utility apps.',
    ],
    cardTags: ['HTML5', 'CSS3', 'JavaScript'],
    modalTags: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
    liveUrl: 'https://harisolla.github.io/Browser-OS/',
    githubUrl: 'https://github.com/Harisolla/Browser-os',
  },
  {
    id: 'algovision',
    num: '08',
    title: 'AlgoVision',
    category: 'Data Structures & Algorithms',
    categories: ['frontend'],
    modalBadge: '08 • Algorithms',
    image: algoVisionImg,
    shortDesc:
      'Algorithm visualizer and inspector designed for step-by-step graphical execution of sorting algorithms.',
    fullDesc:
      'An interactive algorithm visualizer and inspector tool designed for step-by-step graphical execution of sorting routines with live parameter controls.',
    highlights: [
      'Animated step-by-step sorting comparisons and swaps in real time.',
      'Added interactive speed sliders and array size controls for algorithm inspection.',
    ],
    cardTags: ['HTML5', 'CSS3', 'JavaScript', 'Sorting'],
    modalTags: ['HTML5', 'CSS3', 'JavaScript', 'Sorting', 'DSA'],
    liveUrl: 'https://harisolla.github.io/AlgoVision---Algorithm-Visualizer-Inspector/',
    githubUrl: 'https://github.com/Harisolla/AlgoVision---Algorithm-Visualizer-Inspector',
  },
  {
    id: 'bookmark-landing',
    num: '09',
    title: 'Bookmark Landing',
    category: 'Landing Page & UI',
    categories: ['frontend'],
    modalBadge: '09 • Frontend UI',
    image: bookmarkLandingImg,
    shortDesc:
      'A modern responsive product landing page featuring clean tabbed navigation, accordion FAQs, and form validation.',
    fullDesc:
      'A responsive marketing landing page featuring clean tabbed content switches, collapsible FAQ accordions, and client-side form validation.',
    highlights: [
      'Built responsive tabbed feature panels and accessible FAQ accordions.',
      'Added real-time newsletter email validation with clear inline error feedback.',
    ],
    cardTags: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox'],
    modalTags: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox'],
    liveUrl: 'https://harisolla.github.io/Bookmark-landing-page/',
    githubUrl: 'https://github.com/Harisolla/Bookmark-landing-page',
  },
];

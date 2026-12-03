import { lazy, Suspense, useMemo, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useScrollReveal } from './hooks/useScrollReveal';
import { PROJECTS } from './data/projects';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import ProjectsCarousel from './components/ProjectsCarousel';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import ProjectModal from './components/ProjectModal';
import BackToTop from './components/BackToTop';

const BackgroundCanvas = lazy(() => import('./components/BackgroundCanvas'));

function PortfolioContent() {
  const [skillTrack, setSkillTrack] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [resumeTrack, setResumeTrack] = useState('frontend');
  const [selectedProject, setSelectedProject] = useState(null);

  useScrollReveal([skillTrack]);

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(projectFilter));
  }, [projectFilter]);

  function openResume(track = 'frontend') {
    setResumeTrack(track);
    setIsResumeOpen(true);
  }

  return (
    <>
      <Suspense fallback={null}>
        <BackgroundCanvas />
      </Suspense>
      <Sidebar onOpenResume={openResume} />

      <main id="main">
        <Hero onOpenResume={openResume} onSelectProject={setSelectedProject} />
        <About />
        <Skills activeTrack={skillTrack} onChangeTrack={setSkillTrack} />
        <Experience />
        <Education />
        <ProjectsCarousel
          projects={visibleProjects}
          activeFilter={projectFilter}
          onChangeFilter={setProjectFilter}
          isPausedByModal={isResumeOpen || Boolean(selectedProject)}
          onSelectProject={setSelectedProject}
        />
        <Contact />
      </main>

      <ResumeModal
        isOpen={isResumeOpen}
        activeTrack={resumeTrack}
        onChangeTrack={setResumeTrack}
        onClose={() => setIsResumeOpen(false)}
      />
      <ProjectModal
        project={selectedProject}
        projects={visibleProjects}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}

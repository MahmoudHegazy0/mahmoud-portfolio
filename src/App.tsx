import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import type { Language, ProjectItem, Theme } from './data/portfolio';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('mh_lang');
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('mh_theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('mh_lang', lang);
    document.title =
      lang === 'ar'
        ? 'محمود حجازي — أخصائي تكنولوجيا معلومات (IT)'
        : 'Mahmoud Hegazy — IT Specialist';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('mh_theme', theme);
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-canvas text-ink">
        <Navbar
          lang={lang}
          theme={theme}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <main>
          <Hero lang={lang} theme={theme} />
          <About lang={lang} />
          <Experience lang={lang} />
          <Projects lang={lang} onSelectProject={setSelectedProject} />
          <Skills lang={lang} />
          <Contact lang={lang} />
        </main>

        <Footer lang={lang} />

        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

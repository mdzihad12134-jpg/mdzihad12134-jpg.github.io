import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Project } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsBand } from './components/MetricsBand';
import { MarqueeStrip } from './components/MarqueeStrip';
import { WorkSection } from './components/WorkSection';
import { ServicesSection } from './components/ServicesSection';
import { VoicesSection } from './components/VoicesSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyModal } from './components/CaseStudyModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [contactBounceKey, setContactBounceKey] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleShowToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const handleJumpToContact = useCallback((e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    // Delay the spring bounce slightly so the user sees it land right as scrolling arrives
    window.setTimeout(() => {
      setContactBounceKey((prev) => prev + 1);
    }, 420);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navbar onJumpToContact={handleJumpToContact} />
      <main>
        <Hero onSelectProject={setSelectedProject} />
        <MetricsBand />
        <MarqueeStrip />
        <WorkSection onSelectProject={setSelectedProject} />
        <ServicesSection onJumpToContact={handleJumpToContact} />
        <VoicesSection />
      </main>
      <ContactFooter onShowToast={handleShowToast} bounceTrigger={contactBounceKey} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            className="back-to-top"
            aria-label="Scroll back to top"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            whileHover={{ y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={18} strokeWidth={2.2} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;

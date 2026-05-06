import { useRef, useState } from 'react';
import { useScroll, AnimatePresence, motion } from 'framer-motion';
import Navigation, { TabId } from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';

// Dashboard tab
import Dashboard from './components/Dashboard';

// Research tab sections
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import Dataset from './components/Dataset';
import Architecture from './components/Architecture';
import Results from './components/Results';
import AblationStudy from './components/AblationStudy';
import Comparison from './components/Comparison';
import Conclusion from './components/Conclusion';

// Depo tab
import Depo from './components/Depo';

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    // Scroll to top on tab switch
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-scroll overflow-x-hidden"
      style={{ background: '#0B0F19' }}
    >
      <ScrollProgress scrollYProgress={scrollYProgress} />
      <Navigation activeTab={activeTab} onTabChange={handleTabChange} />

      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Dashboard />
          </motion.div>
        )}

        {activeTab === 'research' && (
          <motion.div
            key="research"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Hero scrollYProgress={scrollYProgress} />
            <ProblemStatement />
            <Dataset />
            <Architecture />
            <Results />
            <AblationStudy />
            <Comparison />
            <Conclusion />
          </motion.div>
        )}

        {activeTab === 'depo' && (
          <motion.div
            key="depo"
            id="depo"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Depo />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

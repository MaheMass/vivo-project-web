import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, Eye, CloudRain, GitMerge } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const problems = [
  {
    icon: Eye,
    title: 'Visual Ambiguity',
    desc: 'Multiple diseases share overlapping visual symptoms — color changes, lesions, and surface textures are nearly identical across conditions, causing single-modal CNNs to misclassify.',
  },
  {
    icon: CloudRain,
    title: 'Missing Environmental Context',
    desc: 'Disease progression is tightly coupled to microclimatic conditions. Temperature, humidity, and moisture data are completely ignored by image-only models.',
  },
  {
    icon: GitMerge,
    title: 'Naive Fusion Fails',
    desc: 'Simple concatenation-based multimodal fusion treats all features equally, failing to model the complex cross-modal relationships between visual patterns and sensor readings.',
  },
  {
    icon: AlertTriangle,
    title: 'Real-World Deployment Gap',
    desc: 'Existing systems like i-PomDiagnoser rely purely on image capture with no integration of precision agriculture sensor data, limiting accuracy in field conditions.',
  },
];

export default function ProblemStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="problem">
      <SectionLabel number="01" label="Problem Statement" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        Why Single-Modal<br />
        <span style={{ color: '#D4AF37' }}>Models Fall Short</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        Pomegranate disease detection demands more than visual inspection. Four critical challenges define the problem space.
      </p>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {problems.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group p-6 rounded-2xl border transition-all duration-300 hover:border-yellow-500/40"
            style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
              style={{ background: 'rgba(212,175,55,0.1)' }}>
              <p.icon size={20} style={{ color: '#D4AF37' }} />
            </div>
            <h3 className="text-base font-bold mb-2" style={{ color: '#EAEAEA' }}>{p.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(234,234,234,0.55)' }}>{p.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.7, duration: 0.7 }}
        className="mt-12 p-6 rounded-2xl border-l-4"
        style={{ background: 'rgba(212,175,55,0.05)', borderLeftColor: '#D4AF37' }}
      >
        <p className="text-sm font-medium italic" style={{ color: 'rgba(234,234,234,0.7)' }}>
          "The challenge is not seeing the disease — it's interpreting what you see in the context of when and where it's happening."
        </p>
      </motion.div>
    </SectionWrapper>
  );
}

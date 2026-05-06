import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, ArrowRight, Cpu, Wifi, Leaf } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const contributions = [
  'Cross-modal attention fusion architecture for multimodal agricultural disease detection',
  'Novel synchronization methodology for image + microclimatic sensor datasets',
  'State-of-the-art 99.61% accuracy with graceful degradation to 94.2% in sensor-failure scenarios',
];

const futureWork = [
  { icon: Leaf, text: 'Extension to other fruit crops: mango, apple, citrus' },
  { icon: Wifi, text: 'Real-time IoT sensor integration for edge deployment' },
  { icon: Cpu, text: 'Transformer backbone exploration with larger datasets' },
];

const toughQA = [
  {
    q: 'Is 99.61% overfitting?',
    a: 'Ablation + confusion matrix validate on held-out 535-sample test set. Cross-modal attention provides principled generalization.',
  },
  {
    q: 'Why not a Transformer?',
    a: 'MobileNetV3 is lightweight and deployment-ready. Transformers need significantly more data and compute for comparable performance.',
  },
  {
    q: 'Sensor failure scenario?',
    a: 'Visual stream degrades gracefully to 94.2% — the system is robust, not dependent on sensor availability.',
  },
  {
    q: 'vs. i-PomDiagnoser [9]?',
    a: 'i-PomDiagnoser is purely image-based. CMAF-Net adds environmental fusion with attention, addressing the visual ambiguity gap.',
  },
];

export default function Conclusion() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="conclusion">
      <SectionLabel number="07" label="Conclusion & Future Work" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        Three Contributions,<br />
        <span style={{ color: '#D4AF37' }}>One Unified System</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        CMAF-Net demonstrates that environmental context is not auxiliary — it is essential for robust agricultural disease detection.
      </p>

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contributions */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Key Contributions
          </h3>
          <div className="flex flex-col gap-5">
            {contributions.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="flex items-start gap-3"
              >
                <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: '#D4AF37' }} />
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(234,234,234,0.75)' }}>{c}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(212,175,55,0.7)' }}>
              Future Directions
            </h3>
            <div className="flex flex-col gap-4">
              {futureWork.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12 + 0.5, duration: 0.6 }}
                  className="flex items-center gap-3 p-4 rounded-xl border"
                  style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}
                >
                  <f.icon size={16} style={{ color: '#D4AF37' }} />
                  <p className="text-sm" style={{ color: 'rgba(234,234,234,0.7)' }}>{f.text}</p>
                  <ArrowRight size={14} className="ml-auto flex-shrink-0" style={{ color: 'rgba(212,175,55,0.4)' }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Viva Q&A prep */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Tough Questions — Ready Answers
          </h3>
          <div className="flex flex-col gap-4">
            {toughQA.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="p-4 rounded-xl border"
                style={{ background: 'rgba(212,175,55,0.04)', borderColor: 'rgba(212,175,55,0.15)' }}
              >
                <p className="text-xs font-bold mb-1.5" style={{ color: '#D4AF37' }}>Q: {item.q}</p>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.65)' }}>{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Final statement */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="mt-16 p-8 rounded-3xl text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(28,34,48,0.8) 100%)', border: '1px solid rgba(212,175,55,0.2)' }}
      >
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, #D4AF37 0%, transparent 60%), radial-gradient(circle at 70% 50%, #D4AF37 0%, transparent 60%)`,
        }} />
        <p className="text-2xl md:text-3xl font-black mb-3 relative" style={{ color: '#EAEAEA' }}>
          99.61% Accuracy.
        </p>
        <p className="text-base relative" style={{ color: 'rgba(234,234,234,0.6)' }}>
          Not by adding more parameters — but by adding the right context.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}

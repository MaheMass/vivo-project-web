import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const models = [
  { name: 'VGG16', params: '138M', accuracy: 91.4, color: '#64748b' },
  { name: 'InceptionV3', params: '23.9M', accuracy: 93.1, color: '#64748b' },
  { name: 'ResNet50', params: '25.6M', accuracy: 95.3, color: '#64748b' },
  { name: 'MobileNetV3', params: '5.4M', accuracy: 94.2, color: '#38bdf8' },
  { name: 'CMAF-Net (Ours)', params: '7.2M', accuracy: 99.61, color: '#D4AF37', highlight: true },
];

export default function Comparison() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const maxAcc = 100;

  return (
    <SectionWrapper id="comparison">
      <SectionLabel number="06" label="Model Comparison" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        CMAF-Net vs.<br />
        <span style={{ color: '#D4AF37' }}>Established Baselines</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        Fair comparison on identical train/val/test splits. CMAF-Net achieves the highest accuracy with fewer parameters than ResNet50 or VGG16.
      </p>

      <div ref={ref} className="space-y-4">
        {models.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.7 }}
            className="p-5 rounded-2xl border relative overflow-hidden"
            style={{
              background: m.highlight ? 'rgba(212,175,55,0.06)' : '#1C2230',
              borderColor: m.highlight ? 'rgba(212,175,55,0.35)' : 'rgba(255,255,255,0.07)',
            }}
          >
            {m.highlight && (
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }} />
            )}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="min-w-[180px] flex items-center gap-3">
                {m.highlight && <TrendingUp size={14} style={{ color: '#D4AF37' }} />}
                <div>
                  <p className="text-sm font-bold" style={{ color: m.highlight ? '#D4AF37' : '#EAEAEA' }}>{m.name}</p>
                  <p className="text-xs" style={{ color: 'rgba(234,234,234,0.4)' }}>{m.params} parameters</p>
                </div>
              </div>

              <div className="flex-1 flex items-center gap-4">
                <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: m.color }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${(m.accuracy / maxAcc) * 100}%` } : {}}
                    transition={{ delay: i * 0.12 + 0.4, duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-sm font-black tabular-nums w-16 text-right" style={{ color: m.color }}>
                  {m.accuracy}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="p-5 rounded-2xl border"
          style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}>
          <p className="text-xs font-bold mb-2" style={{ color: '#D4AF37' }}>Why VGG16 underperforms despite 138M params?</p>
          <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.6)' }}>
            More parameters leads to overfitting on this dataset size. VGG16's fully-connected architecture lacks the inductive biases of modern lightweight architectures, and crucially — it cannot leverage environmental sensor data.
          </p>
        </div>
        <div className="p-5 rounded-2xl border"
          style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}>
          <p className="text-xs font-bold mb-2" style={{ color: '#38bdf8' }}>Is 99.61% realistic? Addressing overfitting concerns</p>
          <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.6)' }}>
            The ablation study and per-class confusion matrix confirm generalization on a completely held-out test set. The result is consistent with the model's multimodal advantage — environmental context disambiguates visually similar classes.
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Camera, Cpu, Zap, BarChart2 } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const stages = [
  {
    icon: Camera,
    title: 'Visual Stream',
    subtitle: 'MobileNetV3 Backbone',
    desc: 'Lightweight depthwise separable convolutions extract rich spatial features from 224×224 fruit images. Pretrained on ImageNet and fine-tuned.',
    accent: '#D4AF37',
  },
  {
    icon: Cpu,
    title: 'Environmental Encoder',
    subtitle: 'Sensor Feature MLP',
    desc: 'A 3-layer MLP processes temperature, humidity, soil moisture, rainfall, and wind speed into a dense 128-dim representation.',
    accent: '#38bdf8',
  },
  {
    icon: Zap,
    title: 'Cross-Modal Attention',
    subtitle: 'Bidirectional Fusion',
    desc: 'Environmental features generate attention weights that modulate visual feature maps. Visual context refines sensor embeddings in return — enabling true cross-modal learning.',
    accent: '#4ade80',
  },
  {
    icon: BarChart2,
    title: 'Classification Head',
    subtitle: 'Softmax over 7 Classes',
    desc: 'Fused multimodal representation is fed through a classification MLP with dropout regularization. Softmax outputs per-class disease probability.',
    accent: '#fb923c',
  },
];

export default function Architecture() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="architecture">
      <SectionLabel number="03" label="Architecture" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        Dual-Stream<br />
        <span style={{ color: '#D4AF37' }}>Attention Fusion</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        CMAF-Net processes visual and environmental modalities in parallel before fusing them through learnable cross-modal attention.
      </p>

      {/* Pipeline diagram */}
      <div ref={ref} className="relative">
        {/* Connecting line */}
        <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)' }} />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stages.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col"
            >
              {/* Step number */}
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black mx-auto mb-4 z-10"
                style={{ background: s.accent, color: '#0B0F19' }}>
                {i + 1}
              </div>

              <div className="p-5 rounded-2xl border flex-1"
                style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${s.accent}18` }}>
                  <s.icon size={18} style={{ color: s.accent }} />
                </div>
                <h3 className="text-sm font-bold mb-0.5" style={{ color: '#EAEAEA' }}>{s.title}</h3>
                <p className="text-xs font-medium mb-3" style={{ color: s.accent }}>{s.subtitle}</p>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.55)' }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key design choices */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {[
          {
            q: 'Why MobileNetV3?',
            a: 'Optimized for edge deployment with depthwise separable convolutions — 94.2% accuracy on image stream alone at minimal compute cost.',
          },
          {
            q: 'Early vs. Late vs. Attention Fusion?',
            a: 'Attention fusion outperforms both: early fusion conflates representations, late fusion loses cross-modal interaction signals.',
          },
          {
            q: 'Graceful Degradation',
            a: 'If sensor data is unavailable, the visual stream independently achieves 94.2% — the system does not fail catastrophically.',
          },
        ].map((item) => (
          <div key={item.q} className="p-5 rounded-2xl border"
            style={{ background: 'rgba(212,175,55,0.04)', borderColor: 'rgba(212,175,55,0.15)' }}>
            <p className="text-xs font-bold mb-2" style={{ color: '#D4AF37' }}>{item.q}</p>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.6)' }}>{item.a}</p>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

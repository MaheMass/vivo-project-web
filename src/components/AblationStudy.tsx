import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const configs = [
  {
    label: 'Image Only',
    subtitle: 'Visual stream, no fusion',
    accuracy: 94.2,
    color: '#94a3b8',
    note: 'Strong baseline — limited by visual ambiguity',
  },
  {
    label: 'Environment Only',
    subtitle: 'Sensor MLP, no images',
    accuracy: 78.6,
    color: '#fb923c',
    note: 'Insufficient without spatial disease signatures',
  },
  {
    label: 'Simple Concat Fusion',
    subtitle: 'Naive multimodal baseline',
    accuracy: 96.8,
    color: '#38bdf8',
    note: 'Improved but fails to model cross-modal interaction',
  },
  {
    label: 'CMAF-Net (Full)',
    subtitle: 'Cross-modal attention fusion',
    accuracy: 99.61,
    color: '#D4AF37',
    note: 'Attention weights model environmental context',
    highlight: true,
  },
];

export default function AblationStudy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const max = 100;

  return (
    <SectionWrapper id="ablation">
      <SectionLabel number="05" label="Ablation Study" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        Every Component<br />
        <span style={{ color: '#D4AF37' }}>Earns Its Place</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        Ablation isolates the contribution of each architectural decision. Cross-modal attention provides a +4.8% gain over simple feature concatenation.
      </p>

      <div ref={ref} className="flex flex-col gap-6">
        {configs.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            className="p-5 rounded-2xl border relative overflow-hidden"
            style={{
              background: c.highlight ? 'rgba(212,175,55,0.06)' : '#1C2230',
              borderColor: c.highlight ? 'rgba(212,175,55,0.35)' : 'rgba(255,255,255,0.07)',
            }}
          >
            {c.highlight && (
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }} />
            )}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="min-w-[200px]">
                <div className="flex items-center gap-2 mb-1">
                  {c.highlight && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(212,175,55,0.2)', color: '#D4AF37' }}>BEST</span>
                  )}
                  <span className="text-sm font-bold" style={{ color: '#EAEAEA' }}>{c.label}</span>
                </div>
                <p className="text-xs" style={{ color: 'rgba(234,234,234,0.45)' }}>{c.subtitle}</p>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: c.color }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${(c.accuracy / max) * 100}%` } : {}}
                      transition={{ delay: i * 0.15 + 0.4, duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-base font-black w-16 text-right tabular-nums" style={{ color: c.color }}>
                    {c.accuracy}%
                  </span>
                </div>
                <p className="text-xs" style={{ color: 'rgba(234,234,234,0.45)' }}>{c.note}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {[
          { delta: '+5.41%', from: 'Image-Only → Full', desc: 'Gain from adding environmental fusion with attention' },
          { delta: '+21.01%', from: 'Env-Only → Full', desc: 'Visual stream is essential — sensors alone are insufficient' },
          { delta: '+2.81%', from: 'Concat → Attention', desc: 'Cross-modal attention proves its value over naive fusion' },
        ].map(item => (
          <div key={item.from} className="p-4 rounded-xl text-center border"
            style={{ background: 'rgba(212,175,55,0.04)', borderColor: 'rgba(212,175,55,0.15)' }}>
            <div className="text-2xl font-black mb-1" style={{ color: '#D4AF37' }}>{item.delta}</div>
            <div className="text-xs font-semibold mb-1" style={{ color: '#EAEAEA' }}>{item.from}</div>
            <div className="text-xs" style={{ color: 'rgba(234,234,234,0.5)' }}>{item.desc}</div>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

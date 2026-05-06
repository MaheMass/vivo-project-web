import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Database, Layers, Thermometer, Divide } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const classes = [
  { name: 'Healthy', color: '#22c55e', pct: 16 },
  { name: 'Alternaria Fruit Rot', color: '#ef4444', pct: 14 },
  { name: 'Aspergillus Fruit Rot', color: '#f97316', pct: 14 },
  { name: 'Bacterial Blight', color: '#3b82f6', pct: 14 },
  { name: 'Cercospora Fruit Spot', color: '#a855f7', pct: 14 },
  { name: 'Heart Rot', color: '#ec4899', pct: 14 },
  { name: 'Phytophthora Fruit Rot', color: '#14b8a6', pct: 14 },
];

const splits = [
  { label: 'Training', value: '70%', count: '2,499' },
  { label: 'Validation', value: '20%', count: '714' },
  { label: 'Test', value: '10%', count: '357' },
];

export default function Dataset() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="dataset">
      <SectionLabel number="02" label="Dataset" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        Multimodal<br />
        <span style={{ color: '#D4AF37' }}>Training Data</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        3,570 synchronized image-sensor pairs across 7 disease categories with balanced class distribution and microclimatic metadata.
      </p>

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Disease classes */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Disease Classes
          </h3>
          <div className="flex flex-col gap-3">
            {classes.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="flex items-center gap-3"
              >
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium" style={{ color: '#EAEAEA' }}>{c.name}</span>
                    <span className="text-xs tabular-nums" style={{ color: 'rgba(234,234,234,0.45)' }}>~{c.pct}%</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: c.color }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${c.pct}%` } : {}}
                      transition={{ delay: i * 0.08 + 0.3, duration: 0.8 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info cards */}
        <div className="flex flex-col gap-5">
          {/* Split */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="p-5 rounded-2xl border"
            style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Divide size={16} style={{ color: '#D4AF37' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#D4AF37' }}>Data Split</span>
            </div>
            <div className="flex gap-4">
              {splits.map(s => (
                <div key={s.label} className="flex-1 text-center">
                  <div className="text-xl font-black mb-1" style={{ color: '#EAEAEA' }}>{s.value}</div>
                  <div className="text-xs mb-0.5" style={{ color: 'rgba(234,234,234,0.5)' }}>{s.label}</div>
                  <div className="text-xs tabular-nums" style={{ color: 'rgba(212,175,55,0.7)' }}>{s.count} samples</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Preprocessing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="p-5 rounded-2xl border"
            style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Layers size={16} style={{ color: '#D4AF37' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#D4AF37' }}>Preprocessing</span>
            </div>
            <ul className="flex flex-col gap-2">
              {[
                'Images resized to 224×224, normalized [0,1]',
                'Augmentation: flip, rotate, color jitter',
                'Environmental features z-score normalized',
                'Temporal synchronization of sensor + image',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs" style={{ color: 'rgba(234,234,234,0.65)' }}>
                  <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#D4AF37' }} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Env features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="p-5 rounded-2xl border"
            style={{ background: '#1C2230', borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Thermometer size={16} style={{ color: '#D4AF37' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#D4AF37' }}>Environmental Features</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Temperature', 'Humidity', 'Soil Moisture', 'Rainfall', 'Wind Speed'].map(f => (
                <span key={f} className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: 'rgba(212,175,55,0.1)', color: '#D4AF37' }}>
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

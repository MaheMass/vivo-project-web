import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import SectionLabel from './SectionLabel';

const metrics = [
  { label: 'Accuracy', value: 99.61, color: '#D4AF37' },
  { label: 'Precision', value: 99.58, color: '#38bdf8' },
  { label: 'Recall', value: 99.61, color: '#4ade80' },
  { label: 'F1-Score', value: 99.59, color: '#fb923c' },
  { label: 'Specificity', value: 99.93, color: '#f472b6' },
];

const classResults = [
  { name: 'Healthy', precision: 100, recall: 100, f1: 100 },
  { name: 'Alternaria Rot', precision: 98.6, recall: 100, f1: 99.3 },
  { name: 'Aspergillus Rot', precision: 100, recall: 100, f1: 100 },
  { name: 'Bacterial Blight', precision: 100, recall: 98.6, f1: 99.3 },
  { name: 'Cercospora Spot', precision: 99.3, recall: 100, f1: 99.6 },
  { name: 'Heart Rot', precision: 99.3, recall: 100, f1: 99.6 },
  { name: 'Phytophthora Rot', precision: 100, recall: 98.6, f1: 99.3 },
];

export default function Results() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="results">
      <SectionLabel number="04" label="Results" />
      <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: '#EAEAEA' }}>
        State-of-the-Art<br />
        <span style={{ color: '#D4AF37' }}>Performance</span>
      </h2>
      <p className="text-base mb-16 max-w-xl" style={{ color: 'rgba(234,234,234,0.55)' }}>
        CMAF-Net achieves 99.61% accuracy on the held-out test set (535 samples), validated by per-class metrics and confusion matrix analysis.
      </p>

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Metric gauges */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Overall Metrics
          </h3>
          <div className="flex flex-col gap-5">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium" style={{ color: '#EAEAEA' }}>{m.label}</span>
                  <span className="text-sm font-black tabular-nums" style={{ color: m.color }}>{m.value}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: m.color }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${m.value}%` } : {}}
                    transition={{ delay: i * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 p-4 rounded-xl border-l-4"
            style={{ background: 'rgba(212,175,55,0.05)', borderLeftColor: '#D4AF37' }}
          >
            <p className="text-xs font-semibold mb-1" style={{ color: '#D4AF37' }}>Why Specificity Matters</p>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.6)' }}>
              99.93% specificity means nearly zero false disease positives — critical in agriculture where unnecessary pesticide treatment has high economic and environmental costs.
            </p>
          </motion.div>
        </div>

        {/* Per-class table */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Per-Class Breakdown
          </h3>
          <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <table className="w-full text-xs">
              <thead>
                <tr style={{ background: '#1C2230' }}>
                  <th className="text-left px-4 py-3 font-semibold uppercase tracking-wider" style={{ color: 'rgba(212,175,55,0.7)' }}>Class</th>
                  <th className="px-3 py-3 font-semibold uppercase tracking-wider" style={{ color: 'rgba(212,175,55,0.7)' }}>P</th>
                  <th className="px-3 py-3 font-semibold uppercase tracking-wider" style={{ color: 'rgba(212,175,55,0.7)' }}>R</th>
                  <th className="px-3 py-3 font-semibold uppercase tracking-wider" style={{ color: 'rgba(212,175,55,0.7)' }}>F1</th>
                </tr>
              </thead>
              <tbody>
                {classResults.map((c, i) => (
                  <motion.tr
                    key={c.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.07 + 0.2, duration: 0.5 }}
                    className="border-t"
                    style={{ borderColor: 'rgba(255,255,255,0.05)' }}
                  >
                    <td className="px-4 py-3 font-medium" style={{ color: '#EAEAEA' }}>{c.name}</td>
                    <td className="px-3 py-3 text-center tabular-nums" style={{ color: c.precision === 100 ? '#4ade80' : '#fb923c' }}>
                      {c.precision}
                    </td>
                    <td className="px-3 py-3 text-center tabular-nums" style={{ color: c.recall === 100 ? '#4ade80' : '#fb923c' }}>
                      {c.recall}
                    </td>
                    <td className="px-3 py-3 text-center tabular-nums font-bold" style={{ color: '#D4AF37' }}>
                      {c.f1}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'rgba(234,234,234,0.35)' }}>
            Lowest F1: 99.3% (Alternaria, Bacterial Blight, Phytophthora) — attributed to subtle inter-class visual similarity.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

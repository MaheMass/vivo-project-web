import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, BarChart2, Database, Cpu, TrendingUp, CheckCircle2, Shield, Zap } from 'lucide-react';

const statCards = [
  {
    icon: Award,
    label: 'Overall Accuracy',
    value: '99.61%',
    sub: 'Held-out test set (535 samples)',
    color: '#D4AF37',
    glow: 'rgba(212,175,55,0.15)',
  },
  {
    icon: BarChart2,
    label: 'Overall F1-Score',
    value: '0.9959',
    sub: 'Balanced precision-recall quality',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.12)',
  },
  {
    icon: Database,
    label: 'Dataset Size',
    value: '3,570',
    sub: 'Synchronized image-sensor pairs',
    color: '#4ade80',
    glow: 'rgba(74,222,128,0.12)',
  },
  {
    icon: Cpu,
    label: 'Best Architecture',
    value: 'CMAF-Net',
    sub: 'Cross-Modal Attention Fusion',
    color: '#fb923c',
    glow: 'rgba(251,146,60,0.12)',
  },
];

const modelComparisons = [
  { name: 'ResNet-50 (Image-Only)', accuracy: 91.2, f1: 0.910, color: '#6b7280' },
  { name: 'MobileNetV3 (Image-Only)', accuracy: 93.4, f1: 0.931, color: '#60a5fa' },
  { name: 'MobileNetV3 + Sensor (Concat)', accuracy: 96.8, f1: 0.966, color: '#a78bfa' },
  { name: 'CMAF-Net (Proposed)', accuracy: 99.61, f1: 0.9959, color: '#D4AF37' },
];

const classResults = [
  { name: 'Healthy', precision: 100, recall: 100, f1: 100, color: '#22c55e' },
  { name: 'Alternaria Rot', precision: 98.6, recall: 100, f1: 99.3, color: '#ef4444' },
  { name: 'Aspergillus Rot', precision: 100, recall: 100, f1: 100, color: '#f97316' },
  { name: 'Bacterial Blight', precision: 100, recall: 98.6, f1: 99.3, color: '#3b82f6' },
  { name: 'Cercospora Spot', precision: 99.3, recall: 100, f1: 99.6, color: '#a855f7' },
  { name: 'Heart Rot', precision: 99.3, recall: 100, f1: 99.6, color: '#ec4899' },
  { name: 'Phytophthora Rot', precision: 100, recall: 98.6, f1: 99.3, color: '#14b8a6' },
];

const proofOfConcept = [
  { label: 'Final Project Report', icon: '📄', href: '#', variant: 'outline' },
  { label: 'Publication Report', icon: '📑', href: '#', variant: 'outline' },
  { label: 'Project Demo', icon: '🚀', href: '#depo', variant: 'solid' },
];

export default function Dashboard() {
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);
  const inView1 = useInView(ref1, { once: true, margin: '-60px' });
  const inView2 = useInView(ref2, { once: true, margin: '-60px' });
  const inView3 = useInView(ref3, { once: true, margin: '-60px' });

  return (
    <div className="min-h-screen px-4 md:px-8 py-10 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border"
          style={{ color: '#D4AF37', borderColor: 'rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.06)' }}>
          <Shield size={12} /> Live Metrics Overview
        </div>
        <h1 className="text-3xl md:text-4xl font-black mb-2" style={{ color: '#EAEAEA' }}>
          CMAF-Net <span style={{ color: '#D4AF37' }}>Dashboard</span>
        </h1>
        <p className="text-sm" style={{ color: 'rgba(234,234,234,0.5)' }}>
          Cross-Modal Attention Fusion · Pomegranate Disease Detection · Real-time Performance Metrics
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div ref={ref1} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="relative p-5 rounded-2xl border overflow-hidden group"
            style={{
              background: '#131825',
              borderColor: 'rgba(255,255,255,0.08)',
              boxShadow: `0 0 40px ${card.glow}`,
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(circle at 50% 0%, ${card.glow}, transparent 70%)` }} />
            <div className="flex items-start justify-between mb-4 relative">
              <div className="p-2 rounded-xl" style={{ background: card.glow }}>
                <card.icon size={18} style={{ color: card.color }} />
              </div>
              <Zap size={14} style={{ color: 'rgba(255,255,255,0.15)' }} />
            </div>
            <div className="relative">
              <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'rgba(234,234,234,0.45)' }}>
                {card.label}
              </p>
              <p className="text-2xl font-black mb-1" style={{ color: card.color }}>{card.value}</p>
              <p className="text-xs" style={{ color: 'rgba(234,234,234,0.4)' }}>{card.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Proof of Concept Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mb-10 p-6 rounded-2xl border"
        style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <p className="text-xs uppercase tracking-widest font-semibold mb-5" style={{ color: 'rgba(212,175,55,0.7)' }}>
          Proof of Concept
        </p>
        <div className="flex flex-wrap gap-3">
          {proofOfConcept.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={
                item.variant === 'solid'
                  ? { background: 'linear-gradient(135deg, #D4AF37, #b8962e)', color: '#0B0F19' }
                  : { background: 'rgba(255,255,255,0.05)', color: '#EAEAEA', border: '1px solid rgba(255,255,255,0.12)' }
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      </motion.div>

      {/* Model Comparison + Class Performance */}
      <div ref={ref2} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {/* Model Comparison */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView2 ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="p-6 rounded-2xl border"
          style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Model Comparison
          </h3>
          <div className="flex flex-col gap-5">
            {modelComparisons.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, x: -20 }}
                animate={inView2 ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium truncate mr-2" style={{ color: m.name.includes('Proposed') ? '#D4AF37' : '#EAEAEA' }}>
                    {m.name}
                  </span>
                  <span className="text-xs font-black tabular-nums flex-shrink-0" style={{ color: m.color }}>
                    {m.accuracy}%
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: m.color }}
                    initial={{ width: 0 }}
                    animate={inView2 ? { width: `${m.accuracy}%` } : {}}
                    transition={{ delay: i * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Per-Class Performance */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView2 ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="p-6 rounded-2xl border"
          style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Per-Class Performance
          </h3>
          <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <table className="w-full text-xs">
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <th className="text-left px-3 py-2.5 font-semibold uppercase tracking-wider" style={{ color: 'rgba(212,175,55,0.7)' }}>Class</th>
                  <th className="px-2 py-2.5 font-semibold uppercase tracking-wider text-center" style={{ color: 'rgba(212,175,55,0.7)' }}>P</th>
                  <th className="px-2 py-2.5 font-semibold uppercase tracking-wider text-center" style={{ color: 'rgba(212,175,55,0.7)' }}>R</th>
                  <th className="px-2 py-2.5 font-semibold uppercase tracking-wider text-center" style={{ color: 'rgba(212,175,55,0.7)' }}>F1</th>
                </tr>
              </thead>
              <tbody>
                {classResults.map((c, i) => (
                  <motion.tr
                    key={c.name}
                    initial={{ opacity: 0 }}
                    animate={inView2 ? { opacity: 1 } : {}}
                    transition={{ delay: i * 0.06 + 0.2, duration: 0.4 }}
                    className="border-t"
                    style={{ borderColor: 'rgba(255,255,255,0.04)' }}
                  >
                    <td className="px-3 py-2.5 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
                      <span style={{ color: '#EAEAEA' }}>{c.name}</span>
                    </td>
                    <td className="px-2 py-2.5 text-center tabular-nums" style={{ color: c.precision === 100 ? '#4ade80' : '#fb923c' }}>{c.precision}</td>
                    <td className="px-2 py-2.5 text-center tabular-nums" style={{ color: c.recall === 100 ? '#4ade80' : '#fb923c' }}>{c.recall}</td>
                    <td className="px-2 py-2.5 text-center tabular-nums font-bold" style={{ color: '#D4AF37' }}>{c.f1}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Key Highlights */}
      <div ref={ref3} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: 'Graceful Degradation', body: '94.2% accuracy even when environmental sensors fail — proving the system is robust to hardware failures.', icon: Shield, color: '#4ade80' },
          { title: 'Lightweight Deploy', body: 'MobileNetV3 backbone ensures real-time inference on edge devices and mobile phones without GPU requirement.', icon: Cpu, color: '#38bdf8' },
          { title: 'Near-Zero False Positives', body: '99.93% specificity means farmers avoid costly unnecessary pesticide applications.', icon: TrendingUp, color: '#D4AF37' },
        ].map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 24 }}
            animate={inView3 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="p-5 rounded-2xl border"
            style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={15} style={{ color: h.color }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: h.color }}>{h.title}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.6)' }}>{h.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

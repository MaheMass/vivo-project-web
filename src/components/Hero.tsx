import { motion, MotionValue, useTransform } from 'framer-motion';

interface Props {
  scrollYProgress: MotionValue<number>;
}

export default function Hero({ scrollYProgress }: Props) {
  const y = useTransform(scrollYProgress, [0, 0.12], ['0px', '-80px']);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.12], ['blur(0px)', 'blur(6px)']);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* Radial glow */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)',
      }} />

      <motion.div style={{ y, opacity, filter: blur }} className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-8 border"
          style={{ color: '#D4AF37', borderColor: 'rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.06)' }}
        >
          Research Presentation
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6"
          style={{ color: '#EAEAEA' }}
        >
          CMAF
          <span style={{ color: '#D4AF37' }}>-Net</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="text-lg md:text-xl font-light max-w-2xl mx-auto mb-4 leading-relaxed"
          style={{ color: 'rgba(234,234,234,0.7)' }}
        >
          Cross-Modal Attention Fusion Network for Pomegranate Disease Detection
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="text-sm font-medium tracking-wide"
          style={{ color: 'rgba(212,175,55,0.7)' }}
        >
          Multimodal Deep Learning · MobileNetV3 · Environmental Fusion
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          {[
            { value: '99.61%', label: 'Accuracy' },
            { value: '7', label: 'Disease Classes' },
            { value: '3,570', label: 'Dataset Samples' },
            { value: 'Dual', label: 'Stream Arch.' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black mb-1" style={{ color: '#D4AF37' }}>{stat.value}</div>
              <div className="text-xs uppercase tracking-widest" style={{ color: 'rgba(234,234,234,0.5)' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: 'rgba(212,175,55,0.5)' }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(212,175,55,0.5), transparent)' }}
        />
      </motion.div>
    </section>
  );
}

import { motion, MotionValue, useTransform } from 'framer-motion';

interface Props {
  scrollYProgress: MotionValue<number>;
}

export default function ScrollProgress({ scrollYProgress }: Props) {
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px]" style={{ background: '#1C2230' }}>
      <motion.div
        className="h-full origin-left"
        style={{ width, background: 'linear-gradient(90deg, #D4AF37, #f0d060)' }}
      />
    </div>
  );
}

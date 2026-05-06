import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Download, Server, Smartphone, Cloud, Terminal,
  CheckCircle2, Copy, Package, GitBranch, Cpu, Wifi
} from 'lucide-react';

const deployTargets = [
  {
    icon: Smartphone,
    label: 'Mobile (Android / iOS)',
    desc: 'Optimized TFLite model for on-device inference. Runs at ~30ms per image on mid-range hardware.',
    badge: 'TFLite',
    color: '#4ade80',
    glow: 'rgba(74,222,128,0.12)',
  },
  {
    icon: Server,
    label: 'REST API (FastAPI)',
    desc: 'Dockerized FastAPI server with batch inference, confidence scores, and JSON response.',
    badge: 'Docker',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.12)',
  },
  {
    icon: Cloud,
    label: 'Cloud (AWS / GCP)',
    desc: 'SageMaker and Vertex AI deployment scripts included. Auto-scales with request load.',
    badge: 'Cloud',
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.12)',
  },
  {
    icon: Cpu,
    label: 'Raspberry Pi / Edge',
    desc: 'Optimized ONNX export for edge devices like Raspberry Pi 4 with IoT sensor integration.',
    badge: 'ONNX',
    color: '#fb923c',
    glow: 'rgba(251,146,60,0.12)',
  },
];

const downloads = [
  { label: 'CMAF-Net Weights (.pth)', size: '47.2 MB', icon: Package, color: '#D4AF37' },
  { label: 'TFLite Model (.tflite)', size: '12.8 MB', icon: Smartphone, color: '#4ade80' },
  { label: 'ONNX Export (.onnx)', size: '18.5 MB', icon: Cpu, color: '#38bdf8' },
  { label: 'Docker Image (docker pull)', size: '~820 MB', icon: Server, color: '#a78bfa' },
];

const apiEndpoints = [
  {
    method: 'POST',
    path: '/predict',
    desc: 'Submit image + sensor JSON. Returns class label, confidence, and disease heatmap.',
    methodColor: '#4ade80',
  },
  {
    method: 'POST',
    path: '/predict/batch',
    desc: 'Batch inference for up to 32 images. Returns array of predictions.',
    methodColor: '#4ade80',
  },
  {
    method: 'GET',
    path: '/health',
    desc: 'Returns server health, GPU status, and model version.',
    methodColor: '#38bdf8',
  },
  {
    method: 'GET',
    path: '/model/info',
    desc: 'Returns model architecture summary, class labels, and expected input format.',
    methodColor: '#38bdf8',
  },
];

const sampleCode = `import requests, base64

# Encode image
with open("pomegranate.jpg", "rb") as f:
    img_b64 = base64.b64encode(f.read()).decode()

# Sensor readings
sensor = {
    "temperature": 28.5,   # °C
    "humidity": 72.1,       # %
    "soil_moisture": 0.43,  # 0–1
    "rainfall": 3.2,        # mm/hr
    "wind_speed": 12.4      # km/h
}

# Run inference
resp = requests.post(
    "http://localhost:8000/predict",
    json={"image_b64": img_b64, "sensor": sensor}
)
print(resp.json())
# → {"class": "Healthy", "confidence": 0.997, ...}`;

const timeline = [
  { step: '01', title: 'Download Model', desc: 'Choose your target platform (.pth / .tflite / .onnx)', icon: Download },
  { step: '02', title: 'Configure Environment', desc: 'Install dependencies: torch, fastapi, opencv-python, numpy', icon: Terminal },
  { step: '03', title: 'Connect Sensors', desc: 'Wire DHT22, soil moisture, and anemometer to Raspberry Pi or microcontroller', icon: Wifi },
  { step: '04', title: 'Run Inference', desc: 'POST image + sensor data to /predict endpoint and receive results', icon: CheckCircle2 },
];

export default function Depo() {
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
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border"
          style={{ color: '#4ade80', borderColor: 'rgba(74,222,128,0.3)', background: 'rgba(74,222,128,0.06)' }}
        >
          <Package size={12} /> Deployment Center
        </div>
        <h1 className="text-3xl md:text-4xl font-black mb-2" style={{ color: '#EAEAEA' }}>
          Deploy <span style={{ color: '#4ade80' }}>CMAF-Net</span>
        </h1>
        <p className="text-sm" style={{ color: 'rgba(234,234,234,0.5)' }}>
          Model weights, Docker images, API docs, and quickstart guides for every deployment target
        </p>
      </motion.div>

      {/* Deployment Targets */}
      <p className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: 'rgba(212,175,55,0.7)' }}>
        Deployment Targets
      </p>
      <div ref={ref1} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        {deployTargets.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="p-5 rounded-2xl border group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
            style={{
              background: '#131825',
              borderColor: 'rgba(255,255,255,0.08)',
              boxShadow: `0 0 40px ${t.glow}`,
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 rounded-xl" style={{ background: t.glow }}>
                <t.icon size={18} style={{ color: t.color }} />
              </div>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: t.glow, color: t.color }}
              >
                {t.badge}
              </span>
            </div>
            <p className="text-sm font-bold mb-2" style={{ color: '#EAEAEA' }}>{t.label}</p>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.5)' }}>{t.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Downloads + API Reference */}
      <div ref={ref2} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {/* Downloads */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView2 ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="p-6 rounded-2xl border"
          style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Model Downloads
          </h3>
          <div className="flex flex-col gap-3">
            {downloads.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView2 ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-center justify-between p-3.5 rounded-xl border cursor-pointer group transition-all duration-200 hover:border-opacity-30"
                style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg" style={{ background: `${d.color}18` }}>
                    <d.icon size={14} style={{ color: d.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: '#EAEAEA' }}>{d.label}</p>
                    <p className="text-xs" style={{ color: 'rgba(234,234,234,0.4)' }}>{d.size}</p>
                  </div>
                </div>
                <Download
                  size={15}
                  className="opacity-40 group-hover:opacity-100 transition-opacity"
                  style={{ color: d.color }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* API Reference */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView2 ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="p-6 rounded-2xl border"
          style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(212,175,55,0.7)' }}>
            API Reference
          </h3>
          <div className="flex flex-col gap-3">
            {apiEndpoints.map((ep, i) => (
              <motion.div
                key={ep.path}
                initial={{ opacity: 0, y: 10 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-start gap-3 p-3.5 rounded-xl border"
                style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
              >
                <span
                  className="text-xs font-black px-2 py-0.5 rounded-md flex-shrink-0 mt-0.5"
                  style={{ background: `${ep.methodColor}18`, color: ep.methodColor }}
                >
                  {ep.method}
                </span>
                <div>
                  <p className="text-xs font-mono font-bold mb-1" style={{ color: '#D4AF37' }}>{ep.path}</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.5)' }}>{ep.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quickstart + Deploy Timeline */}
      <div ref={ref3} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Sample */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="p-6 rounded-2xl border"
          style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(212,175,55,0.7)' }}>
              Python Quickstart
            </h3>
            <button
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(234,234,234,0.6)' }}
            >
              <Copy size={11} /> Copy
            </button>
          </div>
          <div className="rounded-xl overflow-hidden" style={{ background: '#0a0d14' }}>
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#fbbe2c' }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28ca41' }} />
              <span className="ml-2 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>predict.py</span>
            </div>
            <pre className="p-4 text-xs overflow-x-auto leading-relaxed" style={{ color: '#a5f3fc', fontFamily: "'Fira Code', 'Courier New', monospace" }}>
              <code>{sampleCode}</code>
            </pre>
          </div>
        </motion.div>

        {/* Deploy Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView3 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="p-6 rounded-2xl border"
          style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(212,175,55,0.7)' }}>
            Getting Started in 4 Steps
          </h3>
          <div className="flex flex-col gap-6">
            {timeline.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: 20 }}
                animate={inView3 ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="flex items-start gap-4"
              >
                <div className="relative flex-shrink-0">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm"
                    style={{ background: 'rgba(212,175,55,0.1)', color: '#D4AF37' }}
                  >
                    {step.step}
                  </div>
                  {i < timeline.length - 1 && (
                    <div
                      className="absolute left-1/2 top-full -translate-x-1/2 w-px h-6"
                      style={{ background: 'rgba(212,175,55,0.2)' }}
                    />
                  )}
                </div>
                <div className="pb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <step.icon size={14} style={{ color: '#D4AF37' }} />
                    <p className="text-sm font-bold" style={{ color: '#EAEAEA' }}>{step.title}</p>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(234,234,234,0.5)' }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Docker pull command */}
          <div
            className="mt-6 flex items-center gap-3 p-3.5 rounded-xl border font-mono text-xs"
            style={{ background: '#0a0d14', borderColor: 'rgba(255,255,255,0.07)', color: '#4ade80' }}
          >
            <GitBranch size={14} style={{ color: '#4ade80', flexShrink: 0 }} />
            <span>docker pull ghcr.io/cmafnet/model:latest</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

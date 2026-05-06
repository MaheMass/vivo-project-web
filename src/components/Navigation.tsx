import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, BookOpen, Rocket, Menu, X } from 'lucide-react';

export type TabId = 'dashboard' | 'research' | 'depo';

interface Props {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'research', label: 'Research', icon: BookOpen },
  { id: 'depo', label: 'Depo', icon: Rocket },
];

export default function Navigation({ activeTab, onTabChange }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-5 py-3 border-b backdrop-blur-xl"
      style={{
        background: 'rgba(11,15,25,0.88)',
        borderColor: 'rgba(255,255,255,0.07)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black"
          style={{ background: 'linear-gradient(135deg, #D4AF37, #b8962e)', color: '#0B0F19' }}
        >
          C
        </div>
        <div>
          <p className="text-xs font-black tracking-widest uppercase leading-none" style={{ color: '#D4AF37' }}>
            CMAF-Net
          </p>
          <p className="text-[10px] leading-none mt-0.5" style={{ color: 'rgba(234,234,234,0.4)' }}>
            Pomegranate Disease Detection
          </p>
        </div>
      </div>

      {/* Tab Pills — Desktop */}
      <nav className="hidden md:flex items-center gap-1 p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-200"
              style={{ color: active ? '#0B0F19' : 'rgba(234,234,234,0.5)' }}
            >
              {active && (
                <motion.div
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'linear-gradient(135deg, #D4AF37, #b8962e)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <tab.icon size={13} className="relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Toggle */}
      <button
        className="md:hidden p-2 rounded-lg"
        style={{ color: '#EAEAEA', background: 'rgba(255,255,255,0.06)' }}
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-1 mx-3 rounded-2xl p-2 border"
            style={{ background: '#131825', borderColor: 'rgba(255,255,255,0.09)' }}
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { onTabChange(tab.id); setMobileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background: active ? 'rgba(212,175,55,0.1)' : 'transparent',
                    color: active ? '#D4AF37' : 'rgba(234,234,234,0.6)',
                  }}
                >
                  <tab.icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

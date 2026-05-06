interface Props {
  number: string;
  label: string;
}

export default function SectionLabel({ number, label }: Props) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-xs font-black tabular-nums" style={{ color: '#D4AF37' }}>{number}</span>
      <div className="h-px flex-1 max-w-12" style={{ background: 'rgba(212,175,55,0.4)' }} />
      <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(212,175,55,0.7)' }}>{label}</span>
    </div>
  );
}

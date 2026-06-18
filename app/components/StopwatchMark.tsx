export default function StopwatchMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="22" r="14" stroke="var(--chrome)" strokeWidth="2" />
      <circle cx="20" cy="22" r="14" stroke="var(--accent)" strokeWidth="2" strokeDasharray="22 200" strokeLinecap="round" transform="rotate(-90 20 22)" />
      <rect x="16" y="3" width="8" height="3.4" rx="1.2" fill="var(--chrome)" />
      <rect x="18.6" y="5.4" width="2.8" height="3" fill="var(--chrome)" />
      <line x1="31" y1="11" x2="33.6" y2="8.4" stroke="var(--chrome)" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="22" x2="20" y2="13.5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="22" x2="25" y2="22" stroke="var(--text)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="20" cy="22" r="1.6" fill="var(--accent)" />
    </svg>
  );
}

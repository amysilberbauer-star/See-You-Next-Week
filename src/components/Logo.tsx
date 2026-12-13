/** Two chairs facing each other with a heart between them: a counselling room. */
export function LogoMark({ height = 28 }: { height?: number }) {
  return (
    <svg height={height} width={(height * 32) / 24} viewBox="0 0 32 24" aria-hidden="true" style={{ flex: 'none' }}>
      <rect x="2" y="7" width="3.2" height="11" rx="1.6" fill="currentColor" />
      <rect x="2" y="13.5" width="10" height="3.4" rx="1.7" fill="currentColor" />
      <path d="M3.6 17v5M10.4 17v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="26.8" y="7" width="3.2" height="11" rx="1.6" fill="currentColor" />
      <rect x="20" y="13.5" width="10" height="3.4" rx="1.7" fill="currentColor" />
      <path d="M28.4 17v5M21.6 17v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 11.5s-2.8-1.7-2.8-3.6a1.5 1.5 0 0 1 2.8-1 1.5 1.5 0 0 1 2.8 1c0 1.9-2.8 3.6-2.8 3.6z" fill="#C46A45" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-words"><i>see you</i> next week</span>
    </span>
  );
}

/** Calendar tile with a heart: a session to come back to each week. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="5" width="36" height="33" rx="9" fill="#24483F" />
      <rect x="11" y="1.5" width="4" height="9" rx="2" fill="#24483F" stroke="#F5F3EE" strokeWidth="1.5" />
      <rect x="25" y="1.5" width="4" height="9" rx="2" fill="#24483F" stroke="#F5F3EE" strokeWidth="1.5" />
      <path d="M20 31.5s-8.2-4.9-8.2-10.6a4.6 4.6 0 0 1 8.2-2.9 4.6 4.6 0 0 1 8.2 2.9c0 5.7-8.2 10.6-8.2 10.6z" fill="#FFFFFF" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-words">
        <span className="logo-soft">see you</span> <span className="logo-strong">next week</span>
      </span>
    </span>
  );
}

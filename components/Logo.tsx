export function Logo({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="18" fill="#493A67" />
      <circle cx="22" cy="22" r="7" fill="#F2AEC3" />
      <circle cx="42" cy="20" r="6" fill="#C3B0E8" />
      <circle cx="18" cy="38" r="6" fill="#F9DF84" />
      <circle cx="46" cy="36" r="7" fill="#BDD58D" />
      <ellipse cx="32" cy="40" rx="11" ry="10" fill="#F9F3E5" />
      <circle cx="28" cy="38" r="1.6" fill="#493A67" />
      <circle cx="36" cy="38" r="1.6" fill="#493A67" />
      <path d="M28 44c2 2 6 2 8 0" stroke="#ED8D76" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

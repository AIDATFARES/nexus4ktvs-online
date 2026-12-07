'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white "N4" on a flat terracotta tile with a teal underline (same drawing as public/brand/nexus4ktv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="12" fill="#c2410c" />
      <text x="32" y="43" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontSize="30" fontWeight="800" fill="#ffffff" letterSpacing="-1">N4</text>
      <rect x="14" y="50" width="36" height="4" rx="2" fill="#2dbeaa" />
    </svg>
  );
}

/** Nexus4kTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Nexus4kTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Nexus4k</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}

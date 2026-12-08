"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const links = [
  ["/", "Club"],
  ["/studio", "Studio 3D"],
  ["/kits", "Kits"],
  ["/radar", "Radar"],
  ["/guia", "Medidas"],
  ["/lab", "Materiales"],
  ["/tech", "Comederos"],
];

export function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="brand">
          <Logo />
          <span>
            PAWPOP
            <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7 }}>Social Club</div>
          </span>
        </Link>
        <nav className="nav-links">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? "active" : ""}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="cta" href="/studio">
          Armá tu collar
        </Link>
      </div>
    </header>
  );
}

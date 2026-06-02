"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "PERFIL" },
  { href: "/projects", label: "PROYECTOS" },
  { href: "/skills", label: "SKILLS" },
  { href: "/hire", label: "CONTRATAR" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b"
      style={{
        backgroundColor: "rgba(10,15,30,0.85)",
        borderColor: "#1e3a5f",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-orbitron text-sm tracking-widest" style={{ color: "#4fc3f7" }}>
          JARVIS<span style={{ color: "#e07b00" }}>.</span>PORTFOLIO
        </Link>

        <ul className="hidden md:flex gap-6">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="font-mono text-xs tracking-wider transition-colors duration-200"
                  style={{
                    color: active ? "#4fc3f7" : "#a8d8f0",
                    borderBottom: active ? "1px solid #4fc3f7" : "none",
                    paddingBottom: "2px",
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu — simple stack */}
        <details className="md:hidden relative">
          <summary
            className="cursor-pointer list-none font-mono text-xs"
            style={{ color: "#4fc3f7" }}
          >
            ☰ MENU
          </summary>
          <ul
            className="absolute right-0 top-8 border flex flex-col gap-0 w-40"
            style={{ backgroundColor: "#0a0f1e", borderColor: "#1e3a5f" }}
          >
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block px-4 py-2 font-mono text-xs tracking-wider hover:bg-opacity-20 transition-colors"
                  style={{ color: "#a8d8f0" }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </nav>
  );
}

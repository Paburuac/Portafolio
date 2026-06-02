import Link from "next/link";
import TypingHeadline from "@/components/TypingHeadline";
import { personal } from "@/config/personal";

export default function Home() {
  return (
    <section className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-6 py-20 scan-in">
      {/* Status bar */}
      <div className="mb-8 flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#4fc3f7" }} aria-hidden="true" />
        <span className="font-mono text-xs tracking-widest" style={{ color: "#4fc3f7" }}>
          SISTEMA ACTIVO — ACCESO AUTORIZADO
        </span>
      </div>

      {/* Name */}
      <h1
        className="text-4xl md:text-6xl tracking-widest text-center mb-4"
        style={{ fontFamily: "var(--font-orbitron), sans-serif", color: "#a8d8f0" }}
      >
        {personal.name.toUpperCase()}
      </h1>

      {/* Typing headline */}
      <div className="h-8 mb-2 flex items-center justify-center" style={{ color: "#4fc3f7" }}>
        <TypingHeadline
          texts={[personal.title, personal.subtitle, "Full Stack Developer"]}
          className="font-mono text-base md:text-lg tracking-wide"
        />
      </div>

      {/* Bio */}
      <p
        className="font-mono text-sm md:text-base text-center max-w-xl mt-4 leading-relaxed"
        style={{ color: "#a8d8f0", opacity: 0.8 }}
      >
        {personal.bio}
      </p>

      {/* CTAs */}
      <div className="flex flex-wrap gap-4 mt-10 justify-center">
        <Link
          href="/projects"
          className="font-orbitron text-xs tracking-widest border px-6 py-3 transition-all duration-200 hover:bg-cyan-400/10"
          style={{ borderColor: "#4fc3f7", color: "#4fc3f7" }}
        >
          VER PROYECTOS
        </Link>
        <Link
          href="/hire"
          className="font-orbitron text-xs tracking-widest border px-6 py-3 transition-all duration-200 hover:bg-orange-500/10"
          style={{ borderColor: "#e07b00", color: "#e07b00" }}
        >
          CONTACTO
        </Link>
      </div>

      {/* Social links */}
      <div className="flex gap-6 mt-8">
        <a
          href={personal.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-wider transition-colors hover:underline"
          style={{ color: "#a8d8f0" }}
          aria-label="GitHub"
        >
          GitHub
        </a>
        <a
          href={personal.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-wider transition-colors hover:underline"
          style={{ color: "#a8d8f0" }}
          aria-label="Instagram"
        >
          Instagram
        </a>
        <a
          href={personal.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-wider transition-colors hover:underline"
          style={{ color: "#a8d8f0" }}
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>
      </div>

      {/* Decorative bottom rule */}
      <div className="mt-16 w-24 h-px" style={{ backgroundColor: "#1e3a5f" }} aria-hidden="true" />
    </section>
  );
}

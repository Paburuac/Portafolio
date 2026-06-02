import HudPanel from "@/components/HudPanel";
import { personal } from "@/config/personal";

export const metadata = { title: "Perfil — JARVIS Portfolio" };

const SocialLink = ({
  href,
  label,
}: {
  href: string;
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-mono text-xs tracking-wider border px-4 py-2 transition-all duration-200 hover:bg-cyan-400/10"
    style={{ borderColor: "#1e3a5f", color: "#4fc3f7" }}
    aria-label={label}
  >
    {label.toUpperCase()}
  </a>
);

export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20 scan-in">
      <p className="font-mono text-xs tracking-widest mb-6" style={{ color: "#e07b00" }}>
        // MÓDULO: PERFIL PERSONAL
      </p>

      <h1
        className="text-3xl md:text-4xl tracking-widest mb-10"
        style={{ fontFamily: "var(--font-orbitron), sans-serif", color: "#a8d8f0" }}
      >
        {personal.name.toUpperCase()}
      </h1>

      <div className="grid gap-6">
        <HudPanel>
          <p className="font-mono text-xs mb-1" style={{ color: "#4fc3f7" }}>TÍTULO</p>
          <p className="font-mono text-sm" style={{ color: "#a8d8f0" }}>{personal.title}</p>
        </HudPanel>

        <HudPanel>
          <p className="font-mono text-xs mb-1" style={{ color: "#4fc3f7" }}>INSTITUCIÓN</p>
          <p className="font-mono text-sm" style={{ color: "#a8d8f0" }}>{personal.subtitle}</p>
        </HudPanel>

        <HudPanel>
          <p className="font-mono text-xs mb-3" style={{ color: "#4fc3f7" }}>PRESENTACIÓN</p>
          <p className="font-mono text-sm leading-relaxed whitespace-pre-line" style={{ color: "#a8d8f0", opacity: 0.9 }}>
            {personal.bio}
          </p>
        </HudPanel>

        <HudPanel>
          <p className="font-mono text-xs mb-4" style={{ color: "#4fc3f7" }}>LINKS SOCIALES</p>
          <div className="flex flex-wrap gap-3">
            <SocialLink href={personal.social.github} label="GitHub" />
            <SocialLink href={personal.social.linkedin} label="LinkedIn" />
            <SocialLink href={personal.social.instagram} label="Instagram" />
            <a
              href={`mailto:${personal.social.email}`}
              className="font-mono text-xs tracking-wider border px-4 py-2 transition-all duration-200 hover:bg-orange-500/10"
              style={{ borderColor: "#1e3a5f", color: "#e07b00" }}
              aria-label="Email"
            >
              EMAIL
            </a>
          </div>
        </HudPanel>
      </div>
    </section>
  );
}

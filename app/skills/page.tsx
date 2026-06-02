import SkillBadge from "@/components/SkillBadge";
import { skills } from "@/config/personal";

export const metadata = { title: "Skills — JARVIS Portfolio" };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-2 h-2 rotate-45 inline-block" style={{ backgroundColor: "#4fc3f7" }} aria-hidden="true" />
        <h2
          className="text-sm tracking-widest"
          style={{ fontFamily: "var(--font-orbitron), sans-serif", color: "#4fc3f7" }}
        >
          {title}
        </h2>
        <div className="flex-1 h-px" style={{ backgroundColor: "#1e3a5f" }} aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

export default function SkillsPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 scan-in">
      <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "#e07b00" }}>
        // MÓDULO: TECNOLOGÍAS
      </p>

      <h1
        className="text-3xl md:text-4xl tracking-widest mb-12"
        style={{ fontFamily: "var(--font-orbitron), sans-serif", color: "#a8d8f0" }}
      >
        SKILLS
      </h1>

      <Section title="LENGUAJES">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {skills.languages.map((s) => (
            <SkillBadge key={s.name} name={s.name} level={s.level} icon={s.icon} />
          ))}
        </div>
      </Section>

      <Section title="FRAMEWORKS & LIBRERÍAS">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {skills.frameworks.map((s) => (
            <SkillBadge key={s.name} name={s.name} level={s.level} icon={s.icon} />
          ))}
        </div>
      </Section>

      <Section title="HERRAMIENTAS">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {skills.tools.map((t) => (
            <SkillBadge key={t.name} name={t.name} icon={t.icon} />
          ))}
        </div>
      </Section>

      <Section title="PREFERENCIAS">
        <div className="flex flex-wrap gap-3">
          {skills.preferences.map((pref) => (
            <span
              key={pref}
              className="font-mono text-xs border px-4 py-2"
              style={{
                borderColor: "#e07b00",
                color: "#e07b00",
                backgroundColor: "rgba(224,123,0,0.08)",
              }}
            >
              {pref}
            </span>
          ))}
        </div>
      </Section>
    </section>
  );
}

import ContactForm from "@/components/ContactForm";
import HudPanel from "@/components/HudPanel";
import { hire, personal } from "@/config/personal";

export const metadata = { title: "Contratar — JARVIS Portfolio" };

export default function HirePage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 scan-in">
      <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "#e07b00" }}>
        // MÓDULO: SERVICIOS & CONTACTO
      </p>

      <h1
        className="text-3xl md:text-4xl tracking-widest mb-3"
        style={{ fontFamily: "var(--font-orbitron), sans-serif", color: "#a8d8f0" }}
      >
        CONTRATAR
      </h1>

      <div className="flex items-center gap-2 mb-12">
        {hire.available && (
          <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#4fc3f7" }} />
        )}
        <span className="font-mono text-xs" style={{ color: "#4fc3f7" }}>
          {hire.availabilityNote}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Rates */}
        <div>
          <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "#4fc3f7" }}>TARIFAS</p>
          <div className="flex flex-col gap-4">
            {hire.rates.map((rate) => (
              <HudPanel key={rate.type}>
                <p className="font-orbitron text-xs mb-1" style={{ color: "#e07b00" }}>{rate.type}</p>
                <p className="font-mono text-sm mb-1" style={{ color: "#a8d8f0" }}>{rate.price}</p>
                <p className="font-mono text-xs opacity-70" style={{ color: "#a8d8f0" }}>{rate.description}</p>
              </HudPanel>
            ))}
          </div>
        </div>

        {/* Work style */}
        <div>
          <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "#4fc3f7" }}>MODALIDAD</p>
          <HudPanel>
            <ul className="flex flex-col gap-2">
              {hire.workStyle.map((item, i) => (
                <li key={i} className="flex gap-2 font-mono text-xs" style={{ color: "#a8d8f0" }}>
                  <span style={{ color: "#4fc3f7" }}>›</span>
                  {item}
                </li>
              ))}
            </ul>
          </HudPanel>
        </div>
      </div>

      {/* Process */}
      <div className="mb-12">
        <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "#4fc3f7" }}>PROCESO</p>
        <div className="flex flex-col sm:flex-row gap-3">
          {hire.process.map((step) => (
            <div
              key={step.step}
              className="relative flex-1 border p-4 flex flex-col gap-1"
              style={{ borderColor: "#1e3a5f", backgroundColor: "rgba(13,26,46,0.6)" }}
            >
              <span className="font-orbitron text-xs" style={{ color: "#e07b00" }}>
                0{step.step}
              </span>
              <span className="font-orbitron text-xs" style={{ color: "#4fc3f7" }}>
                {step.title.toUpperCase()}
              </span>
              <span className="font-mono text-xs opacity-80" style={{ color: "#a8d8f0" }}>
                {step.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact links */}
      <div className="flex flex-wrap gap-4 mb-12">
        <a
          href={personal.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-wider border px-5 py-2 transition-all duration-200 hover:bg-cyan-400/10"
          style={{ borderColor: "#4fc3f7", color: "#4fc3f7" }}
        >
          LinkedIn →
        </a>
        <a
          href={`mailto:${personal.social.email}`}
          className="font-mono text-xs tracking-wider border px-5 py-2 transition-all duration-200 hover:bg-orange-500/10"
          style={{ borderColor: "#e07b00", color: "#e07b00" }}
        >
          {personal.social.email}
        </a>
      </div>

      {/* Contact form */}
      <div>
        <p className="font-mono text-xs tracking-widest mb-6" style={{ color: "#4fc3f7" }}>
          FORMULARIO DE CONTACTO
        </p>
        <HudPanel>
          <ContactForm />
        </HudPanel>
      </div>
    </section>
  );
}

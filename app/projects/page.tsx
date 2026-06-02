import { supabase } from "@/lib/supabase";
import type { Project } from "@/lib/supabase";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "Proyectos — JARVIS Portfolio" };
export const revalidate = 60;

export default async function ProjectsPage() {
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 scan-in">
      <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "#e07b00" }}>
        // MÓDULO: PROYECTOS
      </p>

      <h1
        className="text-3xl md:text-4xl tracking-widest mb-10"
        style={{ fontFamily: "var(--font-orbitron), sans-serif", color: "#a8d8f0" }}
      >
        PROYECTOS
      </h1>

      {error && (
        <p className="font-mono text-sm" style={{ color: "#e07b00" }}>
          ✗ Error al cargar proyectos: {error.message}
        </p>
      )}

      {!error && (!projects || projects.length === 0) && (
        <p className="font-mono text-sm" style={{ color: "#a8d8f0", opacity: 0.6 }}>
          No hay proyectos cargados aún.
        </p>
      )}

      {projects && projects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}

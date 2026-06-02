const LEVEL_COLOR: Record<string, string> = {
  Avanzado: "#4fc3f7",
  Intermedio: "#e07b00",
  Básico: "#a8d8f0",
};

interface SkillBadgeProps {
  name: string;
  level?: string;
  icon?: string;
}

export default function SkillBadge({ name, level }: SkillBadgeProps) {
  const accent = level ? (LEVEL_COLOR[level] ?? "#a8d8f0") : "#a8d8f0";

  return (
    <div
      className="relative border flex flex-col gap-1 px-4 py-3 transition-all duration-200 hover:scale-105"
      style={{
        backgroundColor: "rgba(13,26,46,0.7)",
        borderColor: "#1e3a5f",
      }}
    >
      <span className="absolute top-0 left-0 w-2 h-2 border-t border-l" style={{ borderColor: accent }} aria-hidden="true" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r" style={{ borderColor: accent }} aria-hidden="true" />
      <span className="font-mono text-sm" style={{ color: "#a8d8f0" }}>{name}</span>
      {level && (
        <span className="font-mono text-xs" style={{ color: accent }}>{level}</span>
      )}
    </div>
  );
}

import { ReactNode } from "react";

interface HudPanelProps {
  children: ReactNode;
  className?: string;
}

export default function HudPanel({ children, className = "" }: HudPanelProps) {
  return (
    <div
      className={`relative border p-6 ${className}`}
      style={{
        backgroundColor: "rgba(13,26,46,0.7)",
        borderColor: "#1e3a5f",
      }}
    >
      {/* Corner accents */}
      <span
        className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2"
        style={{ borderColor: "#4fc3f7" }}
        aria-hidden="true"
      />
      <span
        className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2"
        style={{ borderColor: "#4fc3f7" }}
        aria-hidden="true"
      />
      <span
        className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2"
        style={{ borderColor: "#4fc3f7" }}
        aria-hidden="true"
      />
      <span
        className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2"
        style={{ borderColor: "#4fc3f7" }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

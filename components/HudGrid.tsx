"use client";

export default function HudGrid() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
      style={{
        backgroundImage: `
          linear-gradient(rgba(30,58,95,0.18) 1px, transparent 1px),
          linear-gradient(90deg, rgba(30,58,95,0.18) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    />
  );
}

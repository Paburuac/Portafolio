"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const { error } = await supabase.from("contact_messages").insert([form]);
    if (error) {
      setStatus("error");
    } else {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }
  };

  const inputClass =
    "w-full bg-transparent border font-mono text-sm px-4 py-2 outline-none focus:border-cyan-400 transition-colors duration-200";
  const inputStyle = { borderColor: "#1e3a5f", color: "#a8d8f0" };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="name" className="font-mono text-xs mb-1 block" style={{ color: "#4fc3f7" }}>
          NOMBRE
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className={inputClass}
          style={inputStyle}
          placeholder="Tu nombre"
        />
      </div>

      <div>
        <label htmlFor="email" className="font-mono text-xs mb-1 block" style={{ color: "#4fc3f7" }}>
          CORREO
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className={inputClass}
          style={inputStyle}
          placeholder="correo@ejemplo.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="font-mono text-xs mb-1 block" style={{ color: "#4fc3f7" }}>
          MENSAJE
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className={inputClass}
          style={inputStyle}
          placeholder="Cuéntame tu proyecto o idea..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="font-orbitron text-xs tracking-widest border px-6 py-3 transition-all duration-200 disabled:opacity-50"
        style={{
          borderColor: "#4fc3f7",
          color: "#4fc3f7",
          backgroundColor: "transparent",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(79,195,247,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
        }}
      >
        {status === "loading" ? "ENVIANDO..." : "ENVIAR MENSAJE"}
      </button>

      {status === "success" && (
        <p className="font-mono text-xs text-center" style={{ color: "#4fc3f7" }}>
          ✓ Mensaje enviado. Te responderé pronto.
        </p>
      )}
      {status === "error" && (
        <p className="font-mono text-xs text-center" style={{ color: "#e07b00" }}>
          ✗ Hubo un error al enviar. Intenta de nuevo.
        </p>
      )}
    </form>
  );
}

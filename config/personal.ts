export const personal = {
  name: "Pablo Astudillo Carter",
  title: "Analista Programador",
  subtitle: "Egresando de DuocUC, sede Viña del Mar",
  bio: `Desarrollador full stack apasionado por construir aplicaciones web
modernas y eficientes. A puertas de egresar como Analista Programador
de DuocUC Viña del Mar, con experiencia en proyectos reales usando
tecnologías actuales del ecosistema JavaScript y Python.`,

  social: {
    github: "https://github.com/Paburuac",
    linkedin: "https://www.linkedin.com/in/pablo-astudillo-b93413348/",
    instagram: "https://www.instagram.com/paburuasc/?hl=en",
    email: "pabloastudillocarter@gmail.com",
  },
};

export const skills = {
  languages: [
    { name: "JavaScript", level: "Intermedio", icon: "js" },
    { name: "TypeScript", level: "Intermedio", icon: "ts" },
    { name: "Python", level: "Intermedio", icon: "python" },
    { name: "SQL", level: "Intermedio", icon: "sql" },
    { name: "HTML / CSS", level: "Intermedio", icon: "html" },
  ],
  frameworks: [
    { name: "Next.js", level: "Intermedio", icon: "nextjs" },
    { name: "React", level: "Intermedio", icon: "react" },
    { name: "Node.js", level: "Intermedio", icon: "nodejs" },
    { name: "Express", level: "Intermedio", icon: "express" },
    { name: "Tailwind CSS", level: "Intermedio", icon: "tailwind" },
  ],
  tools: [
    { name: "Git / GitHub", icon: "github" },
    { name: "Supabase", icon: "supabase" },
    { name: "PostgreSQL", icon: "postgres" },
    { name: "Vercel", icon: "vercel" },
    { name: "VS Code", icon: "vscode" },
  ],
  preferences: [
    "Fullstack (preferencia backend)",
    "Aplicaciones web por sobre apps móviles",
    "APIs REST",
    "Trabajo remoto",
    "Proyectos con impacto real",
  ],
};

export const hire = {
  available: true,
  availabilityNote: "Disponible para proyectos freelance y tiempo parcial",

  rates: [
    {
      type: "Proyecto completo",
      price: "A convenir según alcance",
      description: "Cotización personalizada según requerimientos",
    },
    {
      type: "Por hora",
      price: "$X USD / hora",
      description: "Para consultorías, fixes puntuales o asesorías",
    },
    {
      type: "Mensual (part-time)",
      price: "$X USD / mes",
      description: "Dedicación parcial, acordamos horas semanales",
    },
  ],

  workStyle: [
    "100% remoto",
    "Comunicación por Slack, Discord o WhatsApp",
    "Entrega por etapas con revisiones acordadas",
    "Código limpio, documentado y con control de versiones en GitHub",
    "Reuniones de seguimiento según necesidad del proyecto",
  ],

  process: [
    { step: 1, title: "Contacto inicial", desc: "Me cuentas tu idea o problema" },
    { step: 2, title: "Cotización", desc: "Analizo el alcance y te envío propuesta" },
    { step: 3, title: "Acuerdo", desc: "Definimos plazos, entregables y pago" },
    { step: 4, title: "Desarrollo", desc: "Construyo con actualizaciones periódicas" },
    { step: 5, title: "Entrega", desc: "Deploy, revisión final y transferencia" },
  ],
};

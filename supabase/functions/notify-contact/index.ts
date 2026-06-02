import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  try {
    const payload = await req.json();
    const record = payload.record;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [Deno.env.get("CONTACT_EMAIL")!],
        subject: `Nuevo mensaje de contacto — ${record.name}`,
        html: `
          <div style="font-family:monospace;background:#0a0f1e;color:#a8d8f0;padding:32px;border:1px solid #1e3a5f;">
            <h2 style="color:#4fc3f7;margin-top:0;">Nuevo mensaje de contacto</h2>
            <p><strong style="color:#4fc3f7;">Nombre:</strong> ${record.name}</p>
            <p><strong style="color:#4fc3f7;">Email:</strong> <a href="mailto:${record.email}" style="color:#e07b00;">${record.email}</a></p>
            <p><strong style="color:#4fc3f7;">Mensaje:</strong></p>
            <p style="border-left:2px solid #4fc3f7;padding-left:16px;white-space:pre-wrap;">${record.message}</p>
            <hr style="border-color:#1e3a5f;margin-top:24px;">
            <p style="font-size:12px;opacity:0.5;">Enviado desde tu portfolio personal</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return new Response(JSON.stringify({ error: err }), { status: 500 });
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
});

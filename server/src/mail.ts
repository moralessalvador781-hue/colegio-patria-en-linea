// Colegio Patria en Línea — correo por Brevo (códigos de acceso).
// Sin BREVO_API_KEY, el envío se apaga solo (el código queda guardado
// y se puede consultar con folio + correo). Nunca se imprime la clave.
const brevoKey = process.env.BREVO_API_KEY ?? "";
const brevoSender = process.env.BREVO_SENDER_EMAIL ?? "";
const mailFrom = process.env.MAIL_FROM ?? "Colegio Patria en Línea <noreply@colegiopatriaenlinea.mx>";

export function mailConfigured(): boolean {
  return brevoKey.length > 0 && brevoSender.length > 0;
}

export async function sendAccessCodeEmail(to: string, code: string, kind: string): Promise<boolean> {
  if (!mailConfigured()) {
    console.warn("[mail] Sin BREVO_API_KEY: código no enviado por correo.");
    return false;
  }
  const plan = kind === "monthly" ? "mensualidad de $249 MXN" : kind === "annual" ? "anualidad de $1,999 MXN" : "clase suelta de $240 MXN";
  const vigencia =
    kind === "annual"
      ? "Tu año completo corre desde tu primera entrada."
      : kind === "monthly"
        ? "Tu prueba gratis dura 24 horas desde tu primera entrada. Después necesitas la mensualidad activa para seguir."
        : "Tu clase dura 24 horas desde tu primera entrada.";
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": brevoKey },
      body: JSON.stringify({
        sender: { email: brevoSender, name: "Colegio Patria en Línea" },
        to: [{ email: to }],
        subject: `Tu código de acceso — Colegio Patria en Línea (${code})`,
        htmlContent: `<p>Hola,</p><p>Tu pago de la ${plan} quedó confirmado.</p><p>Tu código de acceso es:</p><p style="font-size:28px;font-weight:bold;letter-spacing:4px">${code}</p><p>${vigencia}</p><p>Entra en la escuela, escribe tu código y empieza a estudiar.</p><p>Colegio Patria en Línea — WhatsApp 998 183 8125</p>`,
        textContent: `Hola,\n\nTu pago de la ${plan} quedó confirmado.\n\nTu código de acceso es: ${code}\n\n${vigencia}\n\nEntra en la escuela, escribe tu código y empieza a estudiar.\n\nColegio Patria en Línea — WhatsApp 998 183 8125`,
      }),
    });
    if (!res.ok) {
      console.error(`[mail] Brevo ${res.status}: ${(await res.text()).slice(0, 200)}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[mail] Error enviando código:", (err as Error).message);
    return false;
  }
}

export { mailFrom };

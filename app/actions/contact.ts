"use server";

import { brand } from "@/lib/content";

type Result = { ok: true } | { ok: false; error: string };

const SUBJECT_LABEL: Record<string, string> = {
  transport: "Transport / Devis",
  formation: "Formation",
  "devenir-chauffeur": "Devenir chauffeur",
  "devenir-sous-traitant": "Devenir sous-traitant",
  autre: "Autre sujet",
};

export async function sendContact(formData: FormData): Promise<Result> {
  try {
    // honeypot
    if (formData.get("website")) return { ok: true };

    const name = String(formData.get("name") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const subject = String(formData.get("subject") || "autre").trim();
    const message = String(formData.get("message") || "").trim();
    const consent = formData.get("consent");

    if (!name || !email || !message || !consent) {
      return { ok: false, error: "Champs obligatoires manquants." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "Email invalide." };
    }

    const subjectLabel = SUBJECT_LABEL[subject] ?? "Demande";
    const to = process.env.CONTACT_TO_EMAIL || brand.email;
    const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
    const apiKey = process.env.RESEND_API_KEY;

    const text = [
      `Nouveau message depuis groupegaf.fr`,
      ``,
      `Sujet : ${subjectLabel}`,
      `Nom : ${name}`,
      company ? `Société : ${company}` : null,
      `Email : ${email}`,
      phone ? `Téléphone : ${phone}` : null,
      ``,
      `Message :`,
      message,
    ]
      .filter(Boolean)
      .join("\n");

    // Resend (if configured)
    if (apiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from,
          to,
          reply_to: email,
          subject: `[GAF] ${subjectLabel} — ${name}`,
          text,
        }),
        cache: "no-store",
      });

      if (!res.ok) {
        const body = await res.text();
        console.error("Resend error:", res.status, body);
        return { ok: false, error: "Erreur d'envoi côté serveur." };
      }
      return { ok: true };
    }

    // Fallback: just log to server console (dev mode / not configured yet)
    console.log("[CONTACT][DEV ONLY — set RESEND_API_KEY to send emails]\n" + text);
    return { ok: true };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Erreur inconnue.";
    console.error("contact error:", msg);
    return { ok: false, error: "Erreur inattendue. Réessayez plus tard." };
  }
}

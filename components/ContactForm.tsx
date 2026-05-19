"use client";

import { useState, useTransition } from "react";
import { Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { sendContact } from "@/app/actions/contact";

type Subject = "transport" | "formation" | "devenir-chauffeur" | "devenir-sous-traitant" | "autre";

const SUBJECTS: { value: Subject; label: string }[] = [
  { value: "transport", label: "Transport / Devis" },
  { value: "formation", label: "Formation" },
  { value: "devenir-chauffeur", label: "Devenir chauffeur" },
  { value: "devenir-sous-traitant", label: "Devenir sous-traitant" },
  { value: "autre", label: "Autre sujet" },
];

export function ContactForm({ defaultSubject = "transport" }: { defaultSubject?: Subject }) {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    { ok: true } | { ok: false; error: string } | null
  >(null);

  return (
    <form
      className="grid grid-cols-1 md:grid-cols-2 gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(async () => {
          const res = await sendContact(fd);
          if (res?.ok) {
            setStatus({ ok: true });
            (e.target as HTMLFormElement).reset();
          } else {
            setStatus({
              ok: false,
              error: res?.error || "Une erreur est survenue. Réessayez.",
            });
          }
        });
      }}
    >
      <Field label="Nom" name="name" required />
      <Field label="Société (optionnel)" name="company" />
      <Field type="email" label="Email" name="email" required />
      <Field label="Téléphone" name="phone" />

      <div className="md:col-span-2">
        <label className="block text-xs uppercase tracking-wider2 font-semibold text-navy-800/70 mb-2">
          Sujet
        </label>
        <select
          name="subject"
          defaultValue={defaultSubject}
          className="w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
        >
          {SUBJECTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2">
        <label className="block text-xs uppercase tracking-wider2 font-semibold text-navy-800/70 mb-2">
          Votre message
        </label>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Décrivez votre besoin (lignes, volumes, dates, formation visée…)"
          className="w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
        />
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="md:col-span-2 flex items-center gap-2 text-xs text-steel">
        <input
          type="checkbox"
          name="consent"
          required
          className="h-4 w-4 rounded border-navy-300 text-accent focus:ring-accent"
        />
        <span>
          J'accepte que mes informations soient utilisées pour traiter ma
          demande, conformément à la{" "}
          <a
            href="/politique-de-confidentialite"
            className="text-navy-800 underline hover:text-accent"
          >
            politique de confidentialité
          </a>
          .
        </span>
      </div>

      <div className="md:col-span-2 mt-2 flex items-center justify-between gap-4">
        <button
          type="submit"
          disabled={pending}
          className="btn-accent disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? "Envoi…" : "Envoyer le message"}
          <Send className="h-4 w-4" />
        </button>

        {status && status.ok && (
          <div className="flex items-center gap-2 text-sm font-medium text-accent-700">
            <CheckCircle2 className="h-4 w-4" />
            Message envoyé — on revient vers vous rapidement.
          </div>
        )}
        {status && !status.ok && (
          <div className="flex items-center gap-2 text-sm font-medium text-red-600">
            <AlertTriangle className="h-4 w-4" />
            {status.error}
          </div>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider2 font-semibold text-navy-800/70 mb-2">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-800 placeholder:text-steel/60 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
      />
    </div>
  );
}

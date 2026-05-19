import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { brand } from "@/lib/content";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact · Devis transport, formation, partenariat",
  description:
    "Contactez Groupe À Fret — devis transport, inscription formation, partenariat. Réponse sous 24h ouvrées.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ sujet?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const valid = [
    "transport",
    "formation",
    "devenir-chauffeur",
    "devenir-sous-traitant",
    "autre",
  ] as const;
  type Subject = (typeof valid)[number];
  const sujet: Subject = (valid as readonly string[]).includes(params.sujet ?? "")
    ? (params.sujet as Subject)
    : "transport";

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre projet."
        subtitle="Notre exploitation et notre centre de formation reviennent vers vous sous 24h ouvrées."
        breadcrumb={[{ label: "Contact" }]}
      />

      <Section>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-navy-100 bg-white p-8 md:p-10 shadow-card">
              <h2 className="text-2xl font-bold text-navy-800 tracking-tight">
                Envoyez-nous un message
              </h2>
              <p className="mt-2 text-sm text-steel">
                Tous les champs marqués d'un{" "}
                <span className="text-accent">*</span> sont obligatoires.
              </p>
              <div className="mt-8">
                <ContactForm defaultSubject={sujet} />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-navy-gradient text-white p-8 shadow-soft">
              <h2 className="text-xs uppercase tracking-wider2 text-accent font-semibold">
                Coordonnées
              </h2>
              <h3 className="mt-2 text-2xl font-bold">{brand.legalName}</h3>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-accent" />
                  <a
                    href={`tel:${brand.phone.replace(/\s+/g, "")}`}
                    className="hover:text-accent"
                  >
                    {brand.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-accent" />
                  <a
                    href={`mailto:${brand.email}`}
                    className="hover:text-accent"
                  >
                    {brand.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                  <span className="text-white/85">
                    {brand.address.line1}
                    <br />
                    {brand.address.zip} {brand.address.city}
                    <br />
                    {brand.address.country}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 mt-0.5 text-accent" />
                  <span className="text-white/85">{brand.hours}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card">
              <h3 className="text-base font-bold text-navy-800">
                Vous êtes un grand compte ?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Pour les appels d'offres et les contrats pluriannuels,
                contactez directement la direction commerciale par téléphone
                pour un échange dédié.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      {/* Map */}
      <section aria-label="Localisation" className="border-y border-navy-100 bg-navy-50/40">
        <div className="container-wide py-10">
          <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-card aspect-[16/7]">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.405%2C48.640%2C2.435%2C48.660&layer=mapnik&marker=48.650%2C2.420"
              loading="lazy"
              title="Carte — 3 Rue Jules Guesde, 91130 Ris-Orangis"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}

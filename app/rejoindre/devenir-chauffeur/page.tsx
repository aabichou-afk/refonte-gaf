import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { recrutement } from "@/lib/content";
import { ArrowRight, MapPin, Briefcase, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Devenir chauffeur · Offres d'emploi SPL & Super Lourd",
  description:
    "Rejoignez Groupe À Fret en CDI : Chauffeur SPL Caisse Mobile, Chauffeur Super Lourd. Île-de-France.",
};

export default function DevenirChauffeurPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recrutement · On recrute"
        title="Devenir chauffeur chez GAF."
        subtitle={recrutement.intro}
        breadcrumb={[
          { label: "Rejoindre le Groupe", href: "/rejoindre" },
          { label: "Devenir chauffeur" },
        ]}
      />

      <Section eyebrow="Offres d'emploi" title="Nos postes ouverts" align="left">
        <div className="grid md:grid-cols-2 gap-6">
          {recrutement.jobs.map((j) => (
            <article
              key={j.title}
              className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card"
            >
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider2 font-bold">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-3 py-1 text-accent-700">
                  <Briefcase className="h-3 w-3" />
                  {j.contract}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-3 py-1 text-navy-800">
                  <MapPin className="h-3 w-3" />
                  {j.location}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-navy-800 tracking-tight">
                {j.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel">{j.desc}</p>
              <h4 className="mt-6 text-xs uppercase tracking-wider2 font-semibold text-navy-800/70">
                Prérequis
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-steel">
                {j.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-accent" />
                    {r}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?sujet=devenir-chauffeur&poste=${encodeURIComponent(
                  j.title
                )}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-accent transition"
              >
                Postuler
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section variant="tint" eyebrow="Vie au travail" title="Ce qu'on vous propose">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { t: "Flotte récente", d: "Camions récents, entretenus par notre atelier intégré." },
            { t: "Lignes régulières", d: "Plannings stables, retour à domicile fréquent." },
            { t: "Équipe soudée", d: "Exploitation à l'écoute, ambiance familiale." },
            { t: "Formation continue", d: "FIMO/FCO et éco-conduite pris en charge." },
          ].map((b) => (
            <div
              key={b.t}
              className="rounded-xl bg-white border border-navy-100 p-6 shadow-card"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider2 text-navy-800">
                {b.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTA
        title="Pas trouvé l'offre ? Postulez quand même."
        subtitle="On embauche régulièrement. Envoyez-nous votre candidature spontanée et on revient vers vous rapidement."
        primaryLabel="Candidature spontanée"
        primaryHref="/contact?sujet=devenir-chauffeur"
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { ArrowRight, UserCog, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Rejoindre le Groupe · Chauffeurs & Sous-traitants",
  description:
    "Rejoignez Groupe À Fret : offres en CDI pour chauffeurs SPL et opportunités de sous-traitance sur lignes régulières.",
};

export default function RejoindrePage() {
  return (
    <>
      <PageHeader
        eyebrow="Carrières & Partenariats"
        title="Rejoindre le Groupe."
        subtitle="Chez GROUPE À FRET, l'humain est placé au cœur de la réussite. Que vous soyez chauffeur expérimenté ou transporteur indépendant, nous avons une place pour vous."
        breadcrumb={[{ label: "Rejoindre le Groupe" }]}
      />

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/rejoindre/devenir-chauffeur"
            className="group relative overflow-hidden rounded-3xl bg-navy-gradient p-10 text-white shadow-soft transition hover:-translate-y-1"
          >
            <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-accent/20 blur-3xl" />
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white">
              <UserCog className="h-6 w-6" />
            </span>
            <h2 className="mt-6 text-2xl md:text-3xl font-bold tracking-tight">
              Devenir chauffeur
            </h2>
            <p className="mt-3 text-white/75 leading-relaxed">
              Postes en CDI pour SPL Caisse Mobile et Super Lourd —
              Île-de-France. Conditions soignées, ambiance familiale.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-accent">
              Voir les offres
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            href="/rejoindre/devenir-sous-traitant"
            className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-white p-10 text-navy-800 shadow-card transition hover:-translate-y-1"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-50 text-accent-600">
              <Building2 className="h-6 w-6" />
            </span>
            <h2 className="mt-6 text-2xl md:text-3xl font-bold tracking-tight">
              Devenir sous-traitant
            </h2>
            <p className="mt-3 text-steel leading-relaxed">
              Vous êtes transporteur ? Bénéficiez de notre réseau de clients
              pour des opportunités de lignes régulières et un paiement
              garanti sous 30 jours.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold group-hover:text-accent transition">
              Devenir partenaire
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </Section>

      <CTA
        title="Envie de grandir avec nous ?"
        subtitle="Envoyez-nous votre candidature spontanée, on revient vers vous rapidement."
        primaryLabel="Nous contacter"
      />
    </>
  );
}

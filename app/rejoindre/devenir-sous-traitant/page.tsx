import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { sousTraitant } from "@/lib/content";
import { ArrowRight, CheckCircle2, ShieldCheck, GraduationCap, Repeat } from "lucide-react";

export const metadata: Metadata = {
  title: "Devenir sous-traitant · Partenaire transport",
  description:
    "Devenez partenaire de transport de GAF — lignes régulières, paiement 30 jours garanti, accompagnement et formation.",
};

const icons = [ShieldCheck, GraduationCap, Repeat];

export default function DevenirSousTraitantPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partenariat"
        title="Devenez partenaire de transport."
        subtitle={sousTraitant.promise}
        breadcrumb={[
          { label: "Rejoindre le Groupe", href: "/rejoindre" },
          { label: "Devenir sous-traitant" },
        ]}
      />

      <Section eyebrow="Vous êtes transporteur ?" title="Ce que vous y gagnez">
        <div className="grid md:grid-cols-3 gap-6">
          {sousTraitant.benefits.map((b, i) => {
            const Icon = icons[i] ?? CheckCircle2;
            return (
              <div
                key={b.title}
                className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-navy-800">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        variant="tint"
        eyebrow="Conditions préalables"
        title="Ce dont vous avez besoin pour postuler"
        align="left"
      >
        <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
          {sousTraitant.conditions.map((c) => (
            <li
              key={c}
              className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white p-5"
            >
              <CheckCircle2 className="h-5 w-5 mt-0.5 text-accent" />
              <span className="text-sm text-navy-800">{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Vous êtes intéressé ?" title="Inscrivez votre entreprise" align="left">
        <div className="rounded-3xl bg-navy-gradient p-10 text-white shadow-soft max-w-3xl">
          <p className="text-white/85 leading-relaxed">
            Pour proposer les services de votre société, faites-nous parvenir
            les informations essentielles (raison sociale, SIRET, capacité de
            transport, flotte). Notre service exploitation revient vers vous
            sous 48h ouvrées pour étudier les lignes disponibles.
          </p>
          <Link
            href="/contact?sujet=devenir-sous-traitant"
            className="mt-8 btn-accent"
          >
            Devenir partenaire
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CTA
        title="Une question avant de vous lancer ?"
        subtitle="Notre équipe partenariat est joignable directement par téléphone."
        primaryLabel="Nous contacter"
      />
    </>
  );
}

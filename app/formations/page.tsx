import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { formations } from "@/lib/content";
import {
  Clock,
  Calendar,
  Euro,
  CheckCircle2,
  GraduationCap,
  Users,
  School,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Formations transport · Capacité, FIMO, FCO, Titre Pro",
  description:
    "Centre de formation aux métiers du transport routier — Capacité de transport, Titre Pro Exploitant, FIMO, FCO, ADR. Éligible CPF & apprentissage.",
};

export default function FormationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Centre de formation"
        title="Vos formations dédiées aux métiers du transport."
        subtitle="Formez-vous au métiers du transport avec un accompagnement de A à Z, par des professionnels du secteur. La plupart de nos offres sont éligibles au Compte Personnel de Formation (CPF). Pour les inscrits à France Travail (Pôle Emploi), différentes aides existent pour financer votre formation."
        breadcrumb={[{ label: "Formations" }]}
      />

      {/* Catalogue */}
      <Section
        eyebrow="Catalogue"
        title="Nos formations qualifiantes"
        subtitle="Du premier permis poids lourd à la création de votre entreprise de transport, GAF vous accompagne à chaque étape."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formations.map((f) => (
            <article
              key={f.slug}
              className="group relative flex flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-[10px] uppercase tracking-wider2 font-bold text-accent-700">
                  <BadgeCheck className="h-3 w-3" />
                  {f.badge}
                </span>
                {f.cpf && (
                  <span className="text-[10px] uppercase tracking-wider2 font-bold text-navy-800 bg-navy-50 px-2 py-1 rounded">
                    Éligible CPF
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-800 tracking-tight leading-snug">
                {f.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel flex-1">
                {f.desc}
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-2 text-[11px] uppercase tracking-wider2 text-steel border-t border-navy-100 pt-5">
                <div className="flex flex-col gap-1">
                  <dt className="flex items-center gap-1 text-navy-800/60">
                    <Clock className="h-3 w-3" />
                    Durée
                  </dt>
                  <dd className="font-semibold text-navy-800 normal-case tracking-normal">
                    {f.duration}
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="flex items-center gap-1 text-navy-800/60">
                    <Calendar className="h-3 w-3" />
                    Sessions
                  </dt>
                  <dd className="font-semibold text-navy-800 normal-case tracking-normal">
                    {f.when}
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="flex items-center gap-1 text-navy-800/60">
                    <Euro className="h-3 w-3" />
                    Tarif
                  </dt>
                  <dd className="font-semibold text-accent-600 normal-case tracking-normal">
                    {f.price}
                  </dd>
                </div>
              </dl>
              <Link
                href={`/contact?sujet=formation&ref=${f.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 group-hover:text-accent transition"
              >
                S'inscrire / en savoir plus
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* For companies */}
      <Section
        variant="tint"
        eyebrow="Pour les entreprises"
        title="Formez vos équipes en intra ou en école"
        subtitle="Nos formateurs interviennent au plus près de vos enjeux : sur votre site, dans notre centre, ou en école."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Users,
              title: "Formation Intra-Entreprise",
              desc: "Sessions sur-mesure organisées directement dans vos locaux pour limiter les déplacements de vos collaborateurs.",
            },
            {
              icon: GraduationCap,
              title: "Formateur à disposition",
              desc: "Mise à disposition d'un formateur certifié pour vos sessions internes (FIMO, FCO, éco-conduite, ADR).",
            },
            {
              icon: School,
              title: "Intervention en école",
              desc: "Animation de modules en CFA, lycées professionnels et écoles spécialisées dans la logistique.",
            },
          ].map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-navy-100 bg-white p-7 shadow-card"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-white">
                <b.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy-800">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel">{b.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Financements */}
      <Section
        eyebrow="Financements"
        title="Plusieurs solutions de prise en charge"
        align="left"
      >
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: "Compte Personnel de Formation (CPF)",
              desc: "Mobilisez vos droits CPF pour financer tout ou partie de votre formation. Inscription directement sur moncompteformation.gouv.fr.",
            },
            {
              title: "France Travail (Pôle Emploi)",
              desc: "Pour les demandeurs d'emploi : AIF, POEI, AFC… Notre équipe vous accompagne pour monter votre dossier.",
            },
            {
              title: "Apprentissage & Pro-A",
              desc: "Pour les Titres Pro : contrat d'apprentissage ou de professionnalisation, vous touchez un salaire pendant votre formation.",
            },
            {
              title: "Plan de développement des compétences",
              desc: "Les entreprises peuvent financer leurs salariés via leur OPCO de rattachement (notamment OPCO Mobilités).",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="flex gap-4 rounded-xl border border-navy-100 bg-white p-6"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="text-base font-bold text-navy-800">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTA
        title="On vous écoute."
        subtitle="Vous avez besoin d'aide pour choisir votre formation ou monter votre dossier de financement ? Obtenez une consultation gratuite."
        primaryLabel="Être rappelé(e)"
        primaryHref="/contact?sujet=formation"
      />
    </>
  );
}

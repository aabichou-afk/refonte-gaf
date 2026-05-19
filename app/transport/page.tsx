import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ValueCard } from "@/components/ValueCard";
import { ClientsMarquee } from "@/components/ClientsMarquee";
import { CTA } from "@/components/CTA";
import { services, values } from "@/lib/content";
import { CheckCircle2, Map, Truck, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Transport routier · Commissionnaire de transport",
  description:
    "GAF · Commissionnaire de transport — lignes régulières en caisse mobile, semi-remorque et location avec conducteur pour la messagerie, le colis et la distribution.",
};

export default function TransportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Activité Transport"
        title="Votre partenaire de transport, sur lignes régulières."
        subtitle="Spécialisés dans le transport en semi-remorques et caisses mobiles sur des lignes régulières à travers la France, nous intervenons principalement pour la messagerie, le colis et la distribution. Notre expertise repose sur 5 ans d'engagement, de rigueur et de réactivité."
        breadcrumb={[{ label: "Transport" }]}
      />

      <ClientsMarquee title="Une expertise au service des plus exigeants" />

      <Section
        eyebrow="Nos prestations"
        title="3 services pour vos plans de transport"
        subtitle="De la caisse mobile à la mise à disposition de conducteurs, GAF s'adapte à vos quais, vos volumes et vos contraintes réglementaires."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.slug} {...s} />
          ))}
        </div>
      </Section>

      <Section
        variant="tint"
        eyebrow="Pourquoi GAF"
        title="Une exécution sans compromis."
        subtitle="Six engagements concrets pour des opérations fiables et durables."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </Section>

      {/* Couverture + process */}
      <Section
        eyebrow="Notre couverture"
        title="Implantation Île-de-France, rayonnement national."
        subtitle="Depuis Ris-Orangis, nos lignes régulières desservent quotidiennement les grands hubs logistiques français."
        align="left"
      >
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-50 text-accent">
                <Map className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-navy-800">
                Zones desservies
              </h3>
            </div>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-steel">
              {[
                "Île-de-France",
                "Hauts-de-France",
                "Grand Est",
                "Centre-Val de Loire",
                "Bourgogne–Franche-Comté",
                "Auvergne-Rhône-Alpes",
                "Normandie",
                "Pays de la Loire",
              ].map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-navy-gradient text-white p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-accent">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold">
                Notre méthode : 4 étapes
              </h3>
            </div>
            <ol className="mt-6 space-y-4 text-sm text-white/80">
              {[
                "Cadrage du besoin et étude des contraintes (volumes, créneaux, quais)",
                "Proposition commerciale chiffrée sous 24h ouvrées",
                "Mise en route opérationnelle et calibration de la ligne",
                "Suivi temps réel, reporting mensuel, amélioration continue",
              ].map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <CTA
        title="Un plan de transport à challenger ?"
        subtitle="Décrivez-nous votre besoin et nous reviendrons vers vous avec une étude chiffrée sous 24h ouvrées."
        primaryLabel="Demander un devis"
      />
    </>
  );
}

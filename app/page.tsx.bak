import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck, GraduationCap, Building2 } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ClientsMarquee } from "@/components/ClientsMarquee";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ValueCard } from "@/components/ValueCard";
import { EcoSection } from "@/components/EcoSection";
import { CTA } from "@/components/CTA";
import { services, values, brand } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />

      <ClientsMarquee title="On roule pour eux — partenaires de confiance" />

      {/* Three pillar activities */}
      <Section
        eyebrow="Trois métiers · Une équipe"
        title="Le transport routier de A à Z"
        subtitle="Commissionnaire de transport pour les leaders nationaux, organisme de formation aux métiers du transport, et centre de recrutement pour les talents qui veulent grandir avec nous."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Truck,
              kicker: "Transport",
              title: "Lignes régulières messagerie & distribution",
              desc: "Caisse mobile, semi-remorque, location avec conducteur. Une flotte récente et un atelier intégré pour garantir vos plannings.",
              href: "/transport",
            },
            {
              icon: GraduationCap,
              kicker: "Formations",
              title: "Centre de formation transport agréé",
              desc: "Capacité de transport, Titre Pro Exploitant, FIMO/FCO, ADR — financements CPF et apprentissage.",
              href: "/formations",
            },
            {
              icon: Building2,
              kicker: "Sous-traitance",
              title: "Devenir partenaire transporteur",
              desc: "Lignes régulières adaptées, paiement 30 jours garanti, accompagnement de votre montée en charge.",
              href: "/rejoindre/devenir-sous-traitant",
            },
          ].map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group relative flex flex-col rounded-2xl border border-navy-100 bg-white p-8 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                <p.icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <div className="mt-6 text-xs uppercase tracking-wider2 text-accent-600 font-semibold">
                {p.kicker}
              </div>
              <h3 className="mt-1 text-xl font-bold text-navy-800 tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel flex-1">
                {p.desc}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 group-hover:text-accent transition">
                Découvrir
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Services detail */}
      <Section
        variant="tint"
        eyebrow="Votre partenaire de transport"
        title="Nos prestations transport"
        subtitle="Spécialisés dans le transport en semi-remorques et caisses mobiles sur des lignes régulières à travers la France, nous intervenons principalement pour la messagerie, le colis et la distribution."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.slug} {...s} />
          ))}
        </div>
      </Section>

      {/* Fleet pride */}
      <Section
        eyebrow="Une flotte premium"
        title="Haut de gamme et récente."
        subtitle="15 ensembles routiers entretenus dans notre atelier intégré. Une flotte régulièrement renouvelée, conforme aux normes les plus exigeantes — pour des opérations fiables, jour après jour."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-navy-gradient text-white px-8 md:px-14 py-12 shadow-soft grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <div className="eyebrow text-accent">Notre engagement</div>
            <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
              1,5&nbsp;M€ de chiffre d'affaires, 15 ensembles routiers,
              <br className="hidden md:block" /> et des contrats pluriannuels avec les
              leaders nationaux.
            </h3>
            <p className="mt-4 text-white/70 leading-relaxed max-w-2xl">
              Chez GAF, chaque livraison est une promesse de qualité et de
              satisfaction. Performance, fiabilité et respect de
              l'environnement, sans compromis.
            </p>
          </div>
          <div className="flex md:justify-end">
            <Link href="/contact" className="btn-accent">
              Travailler avec nous
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <EcoSection />

      <CTA />
    </>
  );
}

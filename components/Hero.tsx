import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, Truck, Shield, Award, Leaf } from "lucide-react";
import { brand } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative hero-overlay text-white overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:48px_48px] pointer-events-none" />

      <div className="container-wide relative pt-28 md:pt-36 pb-20 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-wider2 text-white/80 backdrop-blur">
              <Leaf className="h-3.5 w-3.5 text-accent" />
              Transporteur engagé · 100% de flotte verte d'ici 2030
            </span>

            <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-balance">
              {brand.tagline}.
              <span className="block text-accent mt-3">
                Grandir ensemble.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg text-white/75 leading-relaxed">
              Commissionnaire de transport et organisme de formation, GAF
              opère des lignes régulières en caisse mobile et semi-remorque
              pour les leaders nationaux de la messagerie.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-accent">
                Demander un devis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/transport" className="btn-light">
                Voir nos prestations
                <ChevronRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${brand.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white"
              >
                <Phone className="h-4 w-4 text-accent" />
                {brand.phoneDisplay}
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-2xl">
              {brand.kpis.map((k) => (
                <div key={k.label} className="border-l-2 border-accent/60 pl-4">
                  <div className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                    {k.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider2 text-white/60 mt-1">
                    {k.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-1 bg-accent/20 blur-2xl rounded-3xl" />
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-7 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Shield className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider2 text-white/60">
                      Partenaire de confiance
                    </div>
                    <div className="text-base font-semibold text-white">
                      Des contrats pluriannuels
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm text-white/70 leading-relaxed">
                  GAF roule au quotidien pour les acteurs majeurs de la
                  messagerie et du e-commerce : DPD, DHL, Colissimo, La Poste,
                  Amazon, FedEx, Chronopost…
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    { icon: Truck, label: "Lignes régulières messagerie & colis" },
                    { icon: Award, label: "Capacité de transport · ADR · CPF" },
                    { icon: Shield, label: "Atelier intégré · disponibilité 24/7" },
                  ].map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center gap-3 text-white/85"
                    >
                      <row.icon className="h-4 w-4 text-accent" strokeWidth={2.2} />
                      {row.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/0 via-transparent to-transparent pointer-events-none" />
    </section>
  );
}

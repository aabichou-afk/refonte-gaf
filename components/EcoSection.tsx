import { Leaf, Recycle, GraduationCap, Wind } from "lucide-react";
import { eco } from "@/lib/content";

const pillarIcons = [Recycle, GraduationCap, Wind];

export function EcoSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-50 via-white to-accent-50" />
        <div className="absolute -top-10 -right-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container-wide py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow">
              <Leaf className="h-3.5 w-3.5" />
              Transition écologique
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-balance text-navy-800">
              {eco.title}
            </h2>
            <p className="mt-5 text-lg font-semibold text-accent-600">
              {eco.sub}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel">
              {eco.body}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-navy-800 p-10 text-white overflow-hidden shadow-soft">
              <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-accent/30 blur-3xl" />
              <div className="relative">
                <div className="text-xs uppercase tracking-wider2 text-white/60">
                  Objectif 2030
                </div>
                <div className="mt-3 text-7xl font-extrabold tracking-tight text-accent">
                  {eco.target.value}
                </div>
                <p className="mt-2 text-sm uppercase tracking-wider2 font-semibold text-white">
                  {eco.target.label}
                </p>
                <p className="mt-6 text-sm leading-relaxed text-white/70">
                  Composée de véhicules électriques, au gaz ou aux
                  biocarburants — anticipation des évolutions réglementaires.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {eco.pillars.map((p, i) => {
            const Icon = pillarIcons[i] ?? Leaf;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-accent-200/60 bg-white/70 p-7 backdrop-blur shadow-card"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h3 className="mt-5 text-base font-bold uppercase tracking-wider2 text-navy-800">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

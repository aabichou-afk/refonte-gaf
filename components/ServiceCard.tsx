import Link from "next/link";
import { Truck, Container, Settings, ArrowRight } from "lucide-react";

const icons = {
  truck: Truck,
  container: Container,
  steering: Settings,
} as const;

export function ServiceCard({
  title,
  short,
  desc,
  icon,
  href = "/transport",
}: {
  title: string;
  short: string;
  desc: string;
  icon: keyof typeof icons;
  href?: string;
}) {
  const Icon = icons[icon];
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-2xl border border-navy-100 bg-white p-8 shadow-card hover:shadow-soft transition-all hover:-translate-y-1 overflow-hidden"
    >
      <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-accent/10 group-hover:bg-accent/15 transition" />
      <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white">
        <Icon className="h-6 w-6" strokeWidth={2} />
      </span>
      <h3 className="relative mt-6 text-xl font-bold text-navy-800 tracking-tight">
        {title}
      </h3>
      <p className="relative mt-1 text-sm font-medium text-accent">{short}</p>
      <p className="relative mt-4 text-sm leading-relaxed text-steel flex-1">
        {desc}
      </p>
      <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 group-hover:text-accent transition">
        En savoir plus
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

import {
  Truck,
  Wrench,
  Leaf,
  Radar,
  Settings,
  Headphones,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  truck: Truck,
  wrench: Wrench,
  leaf: Leaf,
  radar: Radar,
  settings: Settings,
  headset: Headphones,
};

export function ValueCard({
  title,
  sub,
  desc,
  icon,
}: {
  title: string;
  sub: string;
  desc: string;
  icon: string;
}) {
  const Icon = icons[icon] ?? Truck;
  return (
    <div className="group relative rounded-xl border border-navy-100 bg-white p-6 transition hover:border-accent/40 hover:shadow-card">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800 group-hover:bg-accent group-hover:text-white transition">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="flex-1">
          <h3 className="text-base font-bold uppercase tracking-wider2 text-navy-800">
            {title}
          </h3>
          <p className="mt-0.5 text-xs uppercase tracking-wider2 text-accent">
            {sub}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-steel">{desc}</p>
        </div>
      </div>
    </div>
  );
}

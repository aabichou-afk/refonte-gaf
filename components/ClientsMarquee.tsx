import { clients } from "@/lib/content";

// Inline simple wordmarks so the page works even without /public client logos.
const wordmarks: Record<string, React.ReactNode> = {
  FedEx: (
    <span className="text-2xl font-extrabold tracking-tight">
      <span className="text-[#4D148C]">Fed</span>
      <span className="text-[#FF6600]">Ex</span>
    </span>
  ),
  DHL: <span className="text-2xl font-extrabold tracking-widest text-[#D40511]">DHL</span>,
  DPD: <span className="text-2xl font-extrabold tracking-tight text-[#DC0032]">DPD</span>,
  Amazon: <span className="text-2xl font-extrabold tracking-tight text-navy-800">amazon</span>,
  "La Poste": <span className="text-xl font-bold tracking-tight text-[#FFCE00] bg-navy-800 px-2 py-0.5 rounded">LA&nbsp;POSTE</span>,
  Colissimo: <span className="text-xl font-bold tracking-tight text-navy-800">Colissimo</span>,
  Chronopost: <span className="text-xl font-bold tracking-tight text-navy-800">Chronopost</span>,
  GLS: <span className="text-2xl font-extrabold tracking-widest text-[#061AB1]">GLS</span>,
};

export function ClientsMarquee({ title }: { title?: string }) {
  const row = [...clients, ...clients];
  return (
    <section className="border-y border-navy-100 bg-white py-12">
      <div className="container-wide">
        {title && (
          <p className="text-center text-xs uppercase tracking-wider2 text-steel mb-8">
            {title}
          </p>
        )}
        <div className="overflow-hidden marquee-mask">
          <div className="flex animate-marquee gap-16 items-center w-max">
            {row.map((c, i) => (
              <div
                key={c.name + i}
                className="flex items-center justify-center min-w-[160px] grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition"
                aria-label={c.name}
              >
                {wordmarks[c.name] ?? (
                  <span className="text-xl font-bold text-navy-800">{c.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

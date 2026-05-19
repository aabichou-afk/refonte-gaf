import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-navy-gradient text-white">
      <div className="container-wide text-center py-24">
        <div className="text-[8rem] font-extrabold tracking-tight leading-none text-accent">
          404
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold">
          Cette page semble avoir pris la mauvaise sortie.
        </h1>
        <p className="mt-4 text-white/70 max-w-xl mx-auto">
          La page que vous recherchez n'existe pas (ou plus). Revenez à
          l'accueil pour reprendre la route.
        </p>
        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <Link href="/" className="btn-accent">
            <Home className="h-4 w-4" />
            Accueil
          </Link>
          <Link href="/contact" className="btn-light">
            Nous contacter
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

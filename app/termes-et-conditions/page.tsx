import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  title: "Termes et conditions d'utilisation",
  description: "Conditions générales d'utilisation du site groupegaf.fr.",
};

export default function TermesPage() {
  return (
    <>
      <PageHeader
        title="Termes et conditions"
        breadcrumb={[{ label: "Termes et conditions" }]}
      />
      <section className="container-narrow py-16 md:py-20">
        <Prose>
          <p>
            Les présentes conditions générales d'utilisation régissent l'accès
            et l'utilisation du site {brand.url}.
          </p>

          <h2>1. Accès au site</h2>
          <p>
            Le site est accessible gratuitement à tout utilisateur disposant
            d'un accès à internet. {brand.legalName} se réserve le droit
            d'interrompre, suspendre ou modifier sans préavis l'accès à tout
            ou partie du site.
          </p>

          <h2>2. Utilisation des contenus</h2>
          <p>
            Les contenus présents sur le site sont fournis à titre informatif
            et n'ont pas de valeur contractuelle, sauf indication explicite.
            Les tarifs des formations affichés sont indicatifs et peuvent
            varier selon les financements applicables.
          </p>

          <h2>3. Responsabilité</h2>
          <p>
            {brand.legalName} ne saurait être tenu responsable des dommages
            directs ou indirects résultant de l'utilisation du site, ou de
            l'impossibilité de l'utiliser.
          </p>

          <h2>4. Liens externes</h2>
          <p>
            Le site peut contenir des liens vers des sites tiers. {brand.legalName}{" "}
            n'exerce aucun contrôle sur ces sites et décline toute
            responsabilité quant à leur contenu.
          </p>

          <h2>5. Modification des conditions</h2>
          <p>
            {brand.legalName} se réserve le droit de modifier à tout moment
            les présentes conditions. La version applicable est celle en
            vigueur lors de la consultation du site.
          </p>

          <h2>6. Droit applicable</h2>
          <p>
            Les présentes conditions sont soumises au droit français. Tout
            litige sera porté devant les tribunaux compétents.
          </p>
        </Prose>
      </section>
    </>
  );
}

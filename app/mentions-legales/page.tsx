import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site groupegaf.fr.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader
        title="Mentions légales"
        breadcrumb={[{ label: "Mentions légales" }]}
      />
      <section className="container-narrow py-16 md:py-20">
        <Prose>
        <h2>1. Éditeur du site</h2>
        <p>
          Le site <strong>{brand.url.replace("https://", "")}</strong> est édité par{" "}
          <strong>{brand.legalName}</strong>, dont le siège social est situé{" "}
          {brand.address.full}.
        </p>
        <ul>
          <li>Téléphone : {brand.phoneDisplay}</li>
          <li>Email : {brand.email}</li>
          <li>RCS / SIRET : <em>à compléter</em></li>
          <li>N° TVA intracommunautaire : <em>à compléter</em></li>
          <li>Capital social : <em>à compléter</em></li>
          <li>Directeur de la publication : <em>à compléter</em></li>
        </ul>

        <h2>2. Hébergement</h2>
        <p>
          Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca
          Ave #4133, Covina, CA 91723, USA — <a href="https://vercel.com">vercel.com</a>.
          Le nom de domaine est géré par <strong>IONOS SARL</strong>, 7 place de
          la Gare, BP 70109, 57201 Sarreguemines Cedex —{" "}
          <a href="https://www.ionos.fr">ionos.fr</a>.
        </p>

        <h2>3. Propriété intellectuelle</h2>
        <p>
          L'ensemble du contenu du site (textes, images, logos, vidéos) est la
          propriété exclusive de {brand.legalName} ou de ses partenaires.
          Toute reproduction, totale ou partielle, est interdite sans
          autorisation préalable écrite.
        </p>

        <h2>4. Données personnelles</h2>
        <p>
          Le traitement de vos données personnelles est décrit dans notre{" "}
          <a href="/politique-de-confidentialite">
            politique de confidentialité
          </a>
          . Conformément au RGPD, vous disposez d'un droit d'accès, de
          rectification, d'effacement et d'opposition aux données vous
          concernant.
        </p>

        <h2>5. Cookies</h2>
        <p>
          Le site utilise des cookies de mesure d'audience (Google Tag Manager)
          dans les conditions précisées dans notre politique de confidentialité.
        </p>

        <h2>6. Loi applicable</h2>
        <p>
          Le présent site est soumis au droit français. Tout litige relatif à
          son utilisation sera porté devant les tribunaux compétents.
        </p>
        </Prose>
      </section>
    </>
  );
}

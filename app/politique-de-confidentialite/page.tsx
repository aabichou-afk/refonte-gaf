import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de protection des données personnelles du site groupegaf.fr.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <PageHeader
        title="Politique de confidentialité"
        breadcrumb={[{ label: "Politique de confidentialité" }]}
      />
      <section className="container-narrow py-16 md:py-20">
        <Prose>
          <p>
            La présente politique décrit comment <strong>{brand.legalName}</strong>{" "}
            collecte, utilise et protège les données à caractère personnel des
            utilisateurs du site {brand.url}.
          </p>

          <h2>1. Responsable du traitement</h2>
          <p>
            {brand.legalName}, {brand.address.full}. Contact :{" "}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>.
          </p>

          <h2>2. Données collectées</h2>
          <ul>
            <li>Informations de contact (nom, société, email, téléphone)</li>
            <li>Contenu des messages adressés via le formulaire</li>
            <li>Données techniques anonymisées (mesure d'audience)</li>
          </ul>

          <h2>3. Finalités</h2>
          <ul>
            <li>Répondre à vos demandes (devis, formation, recrutement, partenariat)</li>
            <li>Gérer la relation commerciale et contractuelle</li>
            <li>Améliorer l'expérience utilisateur du site</li>
            <li>Respecter nos obligations légales</li>
          </ul>

          <h2>4. Base légale</h2>
          <p>
            Les traitements sont fondés sur votre consentement (formulaire de
            contact, cookies non essentiels), sur l'exécution d'un contrat ou
            de mesures précontractuelles, et sur notre intérêt légitime à
            développer notre activité.
          </p>

          <h2>5. Durée de conservation</h2>
          <p>
            Les données sont conservées le temps strictement nécessaire à la
            finalité du traitement : 3 ans à compter du dernier contact pour
            les prospects, durée de la relation contractuelle augmentée des
            délais légaux pour les clients et partenaires.
          </p>

          <h2>6. Destinataires</h2>
          <p>
            Les données sont accessibles à nos équipes internes (exploitation,
            formation, administratif) et à nos sous-traitants techniques
            (hébergement, email transactionnel) liés par un engagement de
            confidentialité.
          </p>

          <h2>7. Vos droits</h2>
          <p>
            Vous disposez d'un droit d'accès, de rectification, d'effacement,
            d'opposition, de limitation et de portabilité. Pour exercer ces
            droits, contactez-nous à{" "}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>. Vous pouvez
            également introduire une réclamation auprès de la CNIL —{" "}
            <a href="https://www.cnil.fr">cnil.fr</a>.
          </p>

          <h2>8. Cookies</h2>
          <p>
            Notre site utilise des cookies de mesure d'audience anonymisée
            (Google Tag Manager / Google Analytics). Vous pouvez paramétrer
            vos préférences cookies via le bandeau dédié et à tout moment via
            les réglages de votre navigateur.
          </p>
        </Prose>
      </section>
    </>
  );
}

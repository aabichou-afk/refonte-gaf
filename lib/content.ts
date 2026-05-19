// Centralised brand content & data for the GAF site
// Edit here to change copy across all pages.

export const brand = {
  name: "GAF",
  legalName: "Groupe À Fret",
  tagline: "Votre transporteur de demain",
  signature: "Grandir ensemble",
  description:
    "Commissionnaire de transport et organisme de formation aux métiers de la logistique. Lignes régulières messagerie, colis et distribution pour les leaders nationaux.",
  url: "https://www.groupegaf.fr",
  email: "contact@groupegaf.fr",
  phone: "+33 6 17 68 35 48",
  phoneDisplay: "+33 6 17 68 35 48",
  address: {
    line1: "3 Rue Jules Guesde",
    zip: "91130",
    city: "Ris-Orangis",
    country: "France",
    full: "3 Rue Jules Guesde, 91130 Ris-Orangis, France",
  },
  hours: "Lun–Ven · 8h–18h",
  kpis: [
    { value: "1,5 M€", label: "de chiffre d'affaires" },
    { value: "15", label: "ensembles routiers" },
    { value: "5 ans", label: "d'expérience" },
    { value: "24/7", label: "exploitation" },
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const nav: NavItem[] = [
  { label: "Transport", href: "/transport" },
  { label: "Formations", href: "/formations" },
  {
    label: "Rejoindre le Groupe",
    href: "/rejoindre",
    children: [
      {
        label: "Devenir chauffeur",
        href: "/rejoindre/devenir-chauffeur",
        description: "Offres en CDI — SPL & Super Lourd, Île-de-France.",
      },
      {
        label: "Devenir sous-traitant",
        href: "/rejoindre/devenir-sous-traitant",
        description:
          "Partenaire transport : lignes régulières et paiement 30 jours.",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    slug: "porte-caisse-mobile",
    title: "Transport porte-caisse mobile",
    short: "Caisses mobiles, lignes régulières.",
    desc: "Les prestations de GAF s'adressent à toute entreprise utilisant la caisse mobile : entreprises de messagerie, de mono-colis, réseaux de distribution non publics.",
    icon: "truck",
  },
  {
    slug: "tracteur-semi-remorque",
    title: "Transport tracteur semi-remorque",
    short: "Lignes régulières adaptées à vos quais.",
    desc: "En fonction des besoins, des contraintes d'infrastructures ou de quais de chargement, le transport en semi-remorque peut être plus adapté. Nos équipes exploitent des lignes régulières dans les régions où nous sommes implantés.",
    icon: "container",
  },
  {
    slug: "location-conducteur",
    title: "Location de véhicule avec conducteur",
    short: "Mise à disposition flexible.",
    desc: "Bénéficiez de nos véhicules et de nos chauffeurs qualifiés, à la journée ou sur une période définie, pour absorber un surplus d'activité ou sécuriser une ligne stratégique.",
    icon: "steering",
  },
] as const;

export const values = [
  {
    title: "Flotte compétitive",
    sub: "Récente & diversifiée",
    desc: "Tracteurs et porte-caisses régulièrement renouvelés, conformes aux normes Euro 6 et bientôt aux énergies alternatives.",
    icon: "truck",
  },
  {
    title: "Atelier intégré",
    sub: "Rapidité d'intervention",
    desc: "Notre propre atelier de maintenance garantit la disponibilité de la flotte et minimise les arrêts d'exploitation.",
    icon: "wrench",
  },
  {
    title: "Éco-responsable",
    sub: "Réduction de CO₂",
    desc: "Bilan carbone annuel et objectifs chiffrés de réduction de la consommation de carburant et des émissions.",
    icon: "leaf",
  },
  {
    title: "Temps réel",
    sub: "Suivi de la flotte",
    desc: "Géolocalisation et information temps réel sur chacun de vos chargements — visibilité totale pour vos équipes.",
    icon: "radar",
  },
  {
    title: "Service sur-mesure",
    sub: "Adapté au transport",
    desc: "Des solutions construites avec vous, pour vos lignes régulières comme pour vos plans de transport saisonniers.",
    icon: "settings",
  },
  {
    title: "Équipe disponible",
    sub: "24h/24 · 7j/7",
    desc: "Un interlocuteur dédié et une exploitation joignable en permanence. Réactivité, c'est notre engagement quotidien.",
    icon: "headset",
  },
] as const;

export const eco = {
  title: "Faire mieux pour demain, dès aujourd'hui.",
  sub: "Que diriez-vous de concilier transport et mise au vert ?",
  body: "Soucieux de notre impact environnemental, nous nous sommes engagés dans la voie de la transition écologique avec une double ambition : agir sans attendre et répondre à vos préoccupations grandissantes sur le sujet. En pratique, cela nous conduit à réaliser chaque année notre bilan carbone et à fixer des objectifs chiffrés pour réduire durablement notre consommation de carburant et les émissions de gaz à effet de serre.",
  pillars: [
    {
      title: "Renouvellement du parc",
      desc: "Pour garantir la mutation progressive de notre flotte, nous investissons chaque année dans des véhicules plus propres et plus performants.",
    },
    {
      title: "Formation des conducteurs",
      desc: "La transition écologique passe aussi par la conduite : éco-conduite, anticipation et formation continue pour réduire la consommation.",
    },
    {
      title: "Moins de CO₂",
      desc: "Réduction des kilomètres à vide, carburants alternatifs et optimisation des plans de transport pour limiter notre empreinte.",
    },
  ],
  target: { value: "100%", label: "de flotte « verte » à l'horizon 2030" },
} as const;

export const clients = [
  { name: "FedEx", file: "fedex.svg" },
  { name: "DHL", file: "dhl.svg" },
  { name: "DPD", file: "dpd.svg" },
  { name: "Amazon", file: "amazon.svg" },
  { name: "La Poste", file: "laposte.svg" },
  { name: "Colissimo", file: "colissimo.svg" },
  { name: "Chronopost", file: "chronopost.svg" },
  { name: "GLS", file: "gls.svg" },
] as const;

// Formation catalogue
export const formations = [
  {
    slug: "capacite-transport",
    title: "Préparation à l'examen de Capacité de transport",
    duration: "175 heures · 25 jours",
    when: "À la demande",
    price: "2 795 €",
    cpf: true,
    badge: "Prépa examen",
    desc: "Préparez l'attestation de Capacité Professionnelle en Transport routier de marchandises et obtenez le sésame pour créer votre propre entreprise.",
  },
  {
    slug: "creer-entreprise-transport",
    title: "Ouvrez votre propre entreprise de transport",
    duration: "70 heures · 10 jours",
    when: "À la demande",
    price: "2 500 €",
    cpf: true,
    badge: "Création",
    desc: "Un accompagnement complet : statuts, plan de financement, démarches Préfecture, premiers contrats. De l'idée au premier camion.",
  },
  {
    slug: "titre-pro-exploitant",
    title: "Titre Pro · Exploitant de transport routier",
    duration: "6 mois en apprentissage",
    when: "À la demande",
    price: "0 € (rémunéré)",
    cpf: false,
    badge: "Titre Pro · RNCP",
    desc: "Formation diplômante reconnue par l'État. Vous touchez un salaire pendant votre formation et intégrez une équipe d'exploitation expérimentée.",
  },
  {
    slug: "fimo",
    title: "FIMO Marchandises",
    duration: "140 heures · 20 jours",
    when: "À la demande",
    price: "2 050 €",
    cpf: true,
    badge: "Obligatoire",
    desc: "Formation Initiale Minimum Obligatoire pour exercer comme conducteur professionnel de marchandises.",
  },
  {
    slug: "fco",
    title: "FCO Marchandises",
    duration: "35 heures · 5 jours consécutifs",
    when: "À la demande",
    price: "617 €",
    cpf: true,
    badge: "Recyclage",
    desc: "Formation Continue Obligatoire — recyclage quinquennal réglementaire pour les conducteurs poids lourd.",
  },
  {
    slug: "adr",
    title: "ADR 8.2 · Initiale & Recyclage",
    duration: "Selon module",
    when: "À la demande",
    price: "Sur devis",
    cpf: true,
    badge: "Matières dangereuses",
    desc: "Habilitation au transport de matières dangereuses, modules de base et spécialisations citerne / explosifs / radioactifs.",
  },
] as const;

export const recrutement = {
  intro:
    "Chez GROUPE À FRET, l'humain est placé au cœur de la réussite, avec une attention particulière portée aux échanges, à la qualité de vie au travail et à la fidélisation de nos collaborateurs.",
  jobs: [
    {
      title: "Chauffeur SPL · Caisse Mobile",
      contract: "CDI",
      location: "Île-de-France",
      desc: "Vous conduisez des poids lourds et caisses mobiles sur des lignes régulières, et vous vous assurez de la qualité de vos transports.",
      requirements: [
        "Permis CE en cours de validité",
        "FIMO / FCO à jour",
        "Carte conducteur",
        "Expérience SPL appréciée",
      ],
    },
    {
      title: "Chauffeur Super Lourd",
      contract: "CDI",
      location: "Île-de-France",
      desc: "Vous conduisez des poids lourds et vous vous assurez de la qualité de vos transports, dans le respect des réglementations.",
      requirements: [
        "Permis CE en cours de validité",
        "FIMO / FCO à jour",
        "Carte conducteur",
        "Sérieux et ponctualité",
      ],
    },
  ],
} as const;

export const sousTraitant = {
  promise:
    "Devenez partenaire de GAF et bénéficiez de notre réseau de clients pour des opportunités de lignes régulières. Notre promesse : optimiser vos trajets avec les chargements de nos clients, sur des lignes adaptées à vos moyens.",
  benefits: [
    {
      title: "Garantie de paiement",
      desc: "Nous nous engageons à vous payer par virement dans le respect de la réglementation, sous 30 jours.",
    },
    {
      title: "Formation",
      desc: "Profitez de nos infrastructures et de notre centre de formation pour maintenir vos équipes au meilleur niveau (FIMO/FCO, ADR, éco-conduite).",
    },
    {
      title: "Lignes régulières",
      desc: "Accès à un volume récurrent avec nos clients grands comptes — visibilité sur plusieurs mois.",
    },
  ],
  conditions: [
    "Société de transport immatriculée (capacité de transport en règle)",
    "Assurance RC professionnelle à jour",
    "Carte verte et contrôles techniques à jour pour chaque véhicule",
    "Conducteurs disposant des cartes & formations obligatoires (FIMO/FCO)",
  ],
} as const;

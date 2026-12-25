// Toutes les informations du portfolio sont centralisées ici.
// Remplace les valeurs pour mettre le site à jour.

export const profile = {
  firstName: 'Noé',
  lastName: 'Tchègoun TOKPOHOZIN',
  brand: 'Noé Art Conception',
  role: 'Designer graphique',
  location: 'Cotonou, Bénin',
  // Photos et logo optimisés pour le web (sources dans public/images/).
  photo: '/images/noe-portrait-hero.jpg',
  aboutPhoto: '/images/noe-portrait-about.jpg',
  logo: '/images/logo-noe-art-conception.png',
  logoMark: '/images/logo-mark.png',
  tagline:
    "Identités visuelles, logos et supports de communication qui donnent de la présence à vos idées.",
  bio: [
    "Je suis Noé Tchègoun TOKPOHOZIN, designer graphique formé à l'Institut de Multimédia Appliqué (IMA) de Cotonou. Passionné par la création visuelle et la communication graphique, je m'intéresse particulièrement à la conception d'identités visuelles, au design publicitaire et à la création de supports de communication.",
    "Après l'obtention de mon baccalauréat série B en 2024 au Collège Catholique Notre-Dame de Lourdes de Porto-Novo (CCNDL – Maison Mère), j'ai poursuivi mon parcours à l'IMA de Cotonou, où j'ai suivi une formation professionnelle en design graphique.",
    "Dans le cadre de cette formation, j'ai effectué un stage académique de trois mois au sein de TASTEE COM, une agence de communication et d'imprimerie située à Abomey-Calavi. Cette expérience m'a permis de mettre en pratique mes connaissances et de mieux appréhender les réalités du secteur de la communication visuelle.",
  ],
  facts: [
    { label: 'Formation', value: 'IMA Cotonou' },
    { label: 'Diplôme', value: 'Bac B — 2024' },
    { label: 'Expérience', value: 'Stage 3 mois — TASTEE COM' },
    { label: 'Base', value: 'Cotonou, Bénin' },
  ],
}

export const contact = {
  phoneDisplay: '+229 01 43 32 44 31',
  phoneHref: 'tel:+2290143324431',
  whatsapp: 'https://wa.me/2290143324431',
  email: 'noeartconception@gmail.com',
  socials: [
    {
      name: 'Facebook',
      handle: '@noeartconception',
      url: 'https://www.facebook.com/noeartconception',
      icon: 'facebook',
    },
    {
      name: 'Instagram',
      handle: '@noeartconception',
      url: 'https://www.instagram.com/noeartconception',
      icon: 'instagram',
    },
    {
      name: 'TikTok',
      handle: '@no.art.conception',
      url: 'https://www.tiktok.com/@no.art.conception',
      icon: 'tiktok',
    },
  ],
}

export const services = [
  {
    title: 'Création de logo visuel',
    description:
      "Conception de logos et d'identités visuelles pensés pour rendre votre marque reconnaissable, cohérente et mémorable, sur tous vos supports de communication.",
    domains: [
      'Logo',
      'Identité visuelle',
      'Design publicitaire',
      'Supports de communication',
    ],
  },
]

// Les projets s'affichent dans la section "Réalisations".
// Images optimisées dans public/images/projets/. Pour ajouter un projet :
// renseigne title, category, description et image (ex. '/images/projets/mon-projet.jpg').
export const projects = [
  {
    id: 1,
    title: 'GoRéparr — Identité visuelle',
    category: 'Identité visuelle',
    description:
      "Identité et supports de communication pour GoRéparr, plateforme de mise en relation avec des artisans au Bénin : logo, cartes de visite, flyers et offres de lancement.",
    image: '/images/projets/goreparr-identite.jpg',
  },
  {
    id: 2,
    title: 'TASTEE COM — Supports d’imprimerie',
    category: 'Print / Communication',
    description:
      "Flyers, affiches et visuels promotionnels pour l'agence TASTEE COM (Abomey-Calavi) : imprimerie, personnalisation textile et services de communication.",
    image: '/images/projets/tastee-com-imprimerie.jpg',
  },
  {
    id: 3,
    title: 'Noé Tkp — Clásico Day',
    category: 'Design sport / Réseaux sociaux',
    description:
      "Visuels « Match Day » et « Clásico Day » pour la page Noé Tkp : affiches de matchs du Real Madrid pensées pour les réseaux sociaux.",
    image: '/images/projets/noe-tkp-clasico-day.jpg',
  },
  {
    id: 4,
    title: 'Noé Art Conception — Fête des mères',
    category: 'Communication / Réseaux sociaux',
    description:
      "Visuel de fête des mères pour Noé Art Conception : composition photo, typographie script et palette bleu/or dans l'identité de la marque.",
    image: '/images/projets/noe-art-conception-fete-des-meres.jpg',
  },
  {
    id: 5,
    title: 'Les Kpanmans de Ebo — Affiche',
    category: 'Affiche / Food',
    description:
      "Affiche promotionnelle « Coming Soon » pour Les Kpanmans de Ebo : mise en avant du produit, tarifs et informations de livraison dans une composition chaleureuse.",
    image: '/images/projets/kpanmans-affiche.jpg',
  },
  {
    id: 6,
    title: 'Vano Baby — 10 ans du Gang',
    category: 'Affiche événementielle',
    description:
      "Affiche de concert pour Vano Baby : portrait central, typographie impact, dates et grille de billetterie pour l'événement au Majestic Wologuèdè.",
    image: '/images/projets/vano-baby-concert.jpg',
  },
  {
    id: 7,
    title: 'UECC-UAC — Webinaire',
    category: 'Événementiel / Social',
    description:
      "Visuel de webinaire sur l'hygiène bucco-dentaire pour l'Union des Étudiants Chrétiens Célestes de l'UAC : thème, intervenant, date et lien de connexion.",
    image: '/images/projets/uecc-webinaire.jpg',
  },
  {
    id: 8,
    title: 'Gracias Store — Affiche services',
    category: 'Commerce / Affiche',
    description:
      "Affiche de services pour Gracias Store (Porto-Novo) : prestations, visuels produits et coordonnées dans une ambiance noir/or.",
    image: '/images/projets/gracias-store-affiche.jpg',
  },
]

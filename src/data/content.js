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
// Pour ajouter un vrai projet : renseigne title, category, description et image
// (ex. image: '/projets/mon-projet.jpg' placé dans public/projets/), puis supprime
// la propriété placeholder.
export const projects = [
  {
    id: 1,
    title: 'Projet à venir',
    category: 'Identité visuelle',
    description: 'Emplacement réservé à une réalisation.',
    placeholder: true,
  },
  {
    id: 2,
    title: 'Projet à venir',
    category: 'Logo',
    description: 'Emplacement réservé à une réalisation.',
    placeholder: true,
  },
  {
    id: 3,
    title: 'Projet à venir',
    category: 'Support de communication',
    description: 'Emplacement réservé à une réalisation.',
    placeholder: true,
  },
]

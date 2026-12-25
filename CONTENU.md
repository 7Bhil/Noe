# Portfolio — Noé Art Conception

Document de référence regroupant tout le contenu et les éléments utilisés sur le site one-page.

---

## 1. Identité

- **Nom complet** : Noé Tchègoun TOKPOHOZIN
- **Marque** : Noé Art Conception
- **Rôle** : Designer graphique
- **Localisation** : Cotonou, Bénin
- **Signature** : Noé Art Conception — Designer graphique
- **Photo** : à fournir (emplacement prévu dans `public/`, champ `photo` dans `src/data/content.js`)

### Accroche (hero)

> Identités visuelles, logos et supports de communication qui donnent de la présence à vos idées.

---

## 2. Charte graphique

### Couleurs

| Rôle | Hex |
| --- | --- |
| Bleu | `#009FE3` |
| Noir | `#000000` |
| Blanc | `#FFFFFF` |

### Typographie

- **Police** : Montserrat
- **Graisses utilisées** : 400, 500, 600, 700, 800, 900
- **Intégration** : `@fontsource/montserrat` (sous-ensemble latin)

### Styles

- Titres : Montserrat 800/900, casse majuscule, interlettrage serré, lignes compactes
- Textes : Montserrat 400/500, interligne 1,65–1,75
- Boutons : rectangles sans arrondi, bordures noires, accent bleu, survol avec décalage et ombre pleine
- Sections alternées : blanc / noir / bleu

---

## 3. Navigation

- Accueil → `#accueil`
- À propos → `#a-propos`
- Service → `#service`
- Projets → `#projets`
- Contact → `#contact`
- Bouton « Me contacter » → `#contact`
- Menu mobile plein écran avec bouton hamburger
- Lien actif suivi au défilement
- Lien d’évitement « Aller au contenu »

### Marque affichée dans l’en-tête

- Monogramme : `N` (blanc sur carré noir avec point bleu)
- Texte : `Noé Art Conception`
- Sous-texte : `Designer graphique`

---

## 4. Section Accueil (`#accueil`)

- **Surtitre** : `Portfolio — Cotonou, Bénin`
- **Titre** :
  - Noé
  - TOKPOHOZIN
  - **Designer** graphique (« Designer » sur fond bleu)
- **Accroche** :
  > Identités visuelles, logos et supports de communication qui donnent de la présence à vos idées.
- **Boutons** :
  - Voir mes projets → `#projets`
  - Me contacter → `#contact`
- **Points clés** :
  - Logo & identité visuelle
  - Supports de communication
- **Visuel portrait** :
  - Affiche la photo si renseignée
  - Sinon visuel monogramme `N` sur fond noir avec cercle bleu
  - Badge : `NAC®`
  - Étiquette : `Disponible pour vos projets`
- **Bandeau défilant** (bleu, texte noir) :
  - Création de logo
  - Identité visuelle
  - Design publicitaire
  - Supports de communication
  - Noé Art Conception

---

## 5. Section À propos (`#a-propos`)

- **Numéro / libellé** : `01` — `À propos`
- **Titre** : Le design au service de la communication.
- **Signature** :
  - Noé Tchègoun TOKPOHOZIN
  - Noé Art Conception

### Biographie

Je suis Noé Tchègoun TOKPOHOZIN, designer graphique formé à l'Institut de Multimédia Appliqué (IMA) de Cotonou. Passionné par la création visuelle et la communication graphique, je m'intéresse particulièrement à la conception d'identités visuelles, au design publicitaire et à la création de supports de communication.

Après l'obtention de mon baccalauréat série B en 2024 au Collège Catholique Notre-Dame de Lourdes de Porto-Novo (CCNDL – Maison Mère), j'ai poursuivi mon parcours à l'IMA de Cotonou, où j'ai suivi une formation professionnelle en design graphique.

Dans le cadre de cette formation, j'ai effectué un stage académique de trois mois au sein de TASTEE COM, une agence de communication et d'imprimerie située à Abomey-Calavi. Cette expérience m'a permis de mettre en pratique mes connaissances et de mieux appréhender les réalités du secteur de la communication visuelle.

### Informations clés

| Libellé | Valeur |
| --- | --- |
| Formation | IMA Cotonou |
| Diplôme | Bac B — 2024 |
| Expérience | Stage 3 mois — TASTEE COM |
| Base | Cotonou, Bénin |

---

## 6. Section Service (`#service`)

- **Numéro / libellé** : `02` — `Service`
- **Titre** : Création de **logo** visuel (« logo » en bleu)
- **Description** :
  > Conception de logos et d'identités visuelles pensés pour rendre votre marque reconnaissable, cohérente et mémorable, sur tous vos supports de communication.
- **Bouton** : Discuter de mon logo → WhatsApp
- **Domaines de création** (liste numérotée) :
  1. Logo
  2. Identité visuelle
  3. Design publicitaire
  4. Supports de communication

---

## 7. Section Projets (`#projets`)

- **Numéro / libellé** : `03` — `Projets`
- **Titre** : Réalisations sélectionnées.
- **Note** :
  > Identités visuelles, logos et supports de communication — une sélection de travaux à découvrir prochainement.
- **État actuel** : 3 emplacements « Projet à venir » marqués « À compléter » :
  1. Identité visuelle
  2. Logo
  3. Support de communication

### Champs prévus pour chaque projet

- `id`
- `title`
- `category`
- `description`
- `image` (ex. `/projets/mon-projet.jpg` dans `public/projets/`)
- `placeholder` (à supprimer pour un vrai projet)

---

## 8. Section Contact (`#contact`)

- **Numéro / libellé** : `04` — `Contact`
- **Titre** : Parlons de votre **projet**. (« projet » blanc sur fond noir)

### Coordonnées

| Canal | Valeur | Lien |
| --- | --- | --- |
| E-mail | noeartconception@gmail.com | `mailto:noeartconception@gmail.com` |
| Appel | +229 01 43 32 44 31 | `tel:+2290143324431` |
| WhatsApp | +229 01 43 32 44 31 | `https://wa.me/2290143324431` |

### Réseaux sociaux

| Réseau | Identifiant | Lien |
| --- | --- | --- |
| Facebook | @noeartconception | https://www.facebook.com/noeartconception |
| Instagram | @noeartconception | https://www.instagram.com/noeartconception |
| TikTok | @no.art.conception | https://www.tiktok.com/@no.art.conception |

### Pied de page

- `© {{ année }} Noé Art Conception — Tous droits réservés.`
- `Cotonou, Bénin`
- Lien `Haut de page ↑` → `#accueil`

---

## 9. Technique

### Stack

- Vue 3 (Composition API, `<script setup>`)
- Vite 6
- CSS natif (variables CSS, grille, responsive)
- `@fontsource/montserrat`

### Fonctionnalités

- One-page avec ancres et défilement fluide
- Responsive : desktop, tablette, mobile
- Menu mobile et verrouillage du défilement quand il est ouvert
- Suivi de la section active dans la navigation
- Animations d’apparition au défilement (`IntersectionObserver`)
- Respect de `prefers-reduced-motion`
- Liens externes ouverts dans un nouvel onglet avec `rel="noopener noreferrer"`
- Balises SEO de base : titre, description, Open Graph, favicon, `lang="fr"`

### Commandes

```bash
npm install
npm run dev      # développement
npm run build    # build de production
npm run preview  # prévisualisation du build
```

### Structure des fichiers

```text
.
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── CONTENU.md
├── public/
│   └── favicon.svg
└── src/
    ├── App.vue
    ├── main.js
    ├── style.css
    ├── data/
    │   └── content.js
    └── components/
        ├── SiteHeader.vue
        ├── HeroSection.vue
        ├── AboutSection.vue
        ├── ServicesSection.vue
        ├── ProjectsSection.vue
        ├── ContactSection.vue
        └── SocialIcon.vue
```

### Source de vérité du site

Les contenus affichés sont lus depuis `src/data/content.js`. Ce document (`CONTENU.md`) reprend l’intégralité de ces informations pour référence et préparation des contenus à venir (photo, projets, compétences éventuelles).

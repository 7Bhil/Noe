# Noé Art Conception — Portfolio

Portfolio one-page de **Noé Tchègoun TOKPOHOZIN**, designer graphique à Cotonou (Bénin).

## Stack

- Vue 3 (Composition API)
- Vite
- CSS natif
- Police Montserrat (via `@fontsource/montserrat`)

## Lancer le projet

```bash
npm install
npm run dev      # développement (http://localhost:5173)
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Modifier le contenu

Tout le contenu du site est également répertorié dans **[`CONTENU.md`](./CONTENU.md)** (identité, charte, textes, liens, sections, technique).

Les contenus affichés sont lus depuis **`src/data/content.js`** :

- `profile` : nom, rôle, accroche, biographie, infos clés et **photo** ;
- `contact` : téléphone, WhatsApp, e-mail et réseaux sociaux ;
- `services` : service et domaines de création ;
- `projects` : réalisations affichées dans la section Projets.

### Photos et logo

Les images optimisées sont dans `public/images/` :

- `noe-portrait-hero.jpg` : portrait recadré 4:5 pour l'accueil (source `IMG-20261218-WA0014.jpg.jpeg`) ;
- `noe-portrait-about.jpg` : portrait à son espace de travail pour « À propos » (source `IMG-20261218-WA0012.jpg.jpeg`) ;
- `logo-noe-art-conception.png` : logo officiel détouré et optimisé (source `703121015_837597226046757_2194589195755822960_n.jpg`) ;
- `logo-mark.png` : monogramme extrait du logo pour l'en-tête.

Pour changer de photo, dépose le nouveau fichier dans `public/images/` puis mets à jour `photo` ou `aboutPhoto` dans `profile` (`src/data/content.js`).

### Ajouter un projet

1. Place l'image optimisée dans `public/images/projets/` (par exemple `public/images/projets/logo-client.jpg`).
2. Ajoute une entrée dans `projects` (`src/data/content.js`) :

```js
{
  id: 9,
  title: 'Nom du projet',
  category: 'Identité visuelle',
  description: 'Courte description du projet.',
  image: '/images/projets/logo-client.jpg',
}
```

## Structure

```
src/
  App.vue
  main.js
  style.css
  data/content.js
  components/
    SiteHeader.vue
    HeroSection.vue
    AboutSection.vue
    ServicesSection.vue
    ProjectsSection.vue
    ContactSection.vue
    SocialIcon.vue
public/
  favicon.png
  images/
    logo-noe-art-conception.png
    logo-mark.png
    noe-portrait-hero.jpg
    noe-portrait-about.jpg
    projets/
      goreparr-identite.jpg
      tastee-com-imprimerie.jpg
      noe-tkp-clasico-day.jpg
      noe-art-conception-fete-des-meres.jpg
      kpanmans-affiche.jpg
      vano-baby-concert.jpg
      uecc-webinaire.jpg
      gracias-store-affiche.jpg
```

## Charte

- Bleu : `#009FE3`
- Noir : `#000000`
- Blanc : `#FFFFFF`
- Typographie : Montserrat

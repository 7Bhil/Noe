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

### Ajouter la photo

1. Place la photo dans `public/` (par exemple `public/photo-noe.jpg`).
2. Renseigne `photo: '/photo-noe.jpg'` dans `profile` (fichier `src/data/content.js`).

En attendant, un visuel monogramme « N » s'affiche automatiquement.

### Ajouter un projet

1. Place l'image dans `public/projets/` (par exemple `public/projets/logo-client.jpg`).
2. Remplace un projet placeholder dans `projects` :

```js
{
  id: 1,
  title: 'Nom du projet',
  category: 'Identité visuelle',
  description: 'Courte description du projet.',
  image: '/projets/logo-client.jpg',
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
  favicon.svg
```

## Charte

- Bleu : `#009FE3`
- Noir : `#000000`
- Blanc : `#FFFFFF`
- Typographie : Montserrat

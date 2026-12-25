<script setup>
import { projects } from '../data/content.js'
</script>

<template>
  <section id="projets" class="section projects">
    <div class="container">
      <div class="projects__head">
        <div>
          <p class="section-label reveal">
            <span class="section-label__index">03</span>
            Projets
          </p>
          <h2 class="section-title reveal reveal--mask">Réalisations sélectionnées.</h2>
        </div>
        <p class="projects__note reveal">
          Identité visuelle, print, affichage et design pour les réseaux sociaux —
          une sélection de réalisations pour marques, agences et événements.
        </p>
      </div>

      <div class="projects__grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="project reveal"
          :class="{ 'project--placeholder': project.placeholder }"
          :data-delay="(index % 3) * 70"
        >
          <div class="project__visual" :class="`project__visual--${(index % 3) + 1}`">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`Aperçu du projet ${project.title}`"
              class="project__img"
              loading="lazy"
            />
            <template v-else>
              <span class="project__shape project__shape--a" aria-hidden="true"></span>
              <span class="project__shape project__shape--b" aria-hidden="true"></span>
              <span class="project__shape project__shape--c" aria-hidden="true"></span>
              <span class="project__number" aria-hidden="true">0{{ index + 1 }}</span>
            </template>
            <span v-if="project.placeholder" class="project__status">À compléter</span>
          </div>

          <div class="project__body">
            <span class="project__category">{{ project.category }}</span>
            <h3 class="project__title">{{ project.title }}</h3>
            <p class="project__desc">{{ project.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

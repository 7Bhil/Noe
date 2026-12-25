<script setup>
import { profile } from '../data/content.js'

const marqueeItems = [
  'Création de logo',
  'Identité visuelle',
  'Design publicitaire',
  'Supports de communication',
  'Noé Art Conception',
]
</script>

<template>
  <section id="accueil" class="hero">
    <div class="container hero__grid">
      <div class="hero__copy">
        <p class="eyebrow reveal">
          <span class="eyebrow__mark" aria-hidden="true"></span>
          Portfolio — Cotonou, Bénin
        </p>

        <h1 class="hero__title">
          <span class="hero__line reveal">
            <span class="hero__line-inner">Noé</span>
          </span>
          <span class="hero__line hero__line--name reveal">
            <span class="hero__line-inner">TOKPOHOZIN</span>
          </span>
          <span class="hero__line hero__line--role reveal">
            <span class="hero__line-inner">
              <span class="highlight">Designer</span> graphique
            </span>
          </span>
        </h1>

        <p class="hero__lead reveal">{{ profile.tagline }}</p>

        <div class="hero__actions reveal">
          <a href="#projets" class="btn btn--blue">
            Voir mes projets
            <span aria-hidden="true">↗</span>
          </a>
          <a href="#contact" class="btn btn--ghost">Me contacter</a>
        </div>

        <div class="hero__meta reveal">
          <span>Logo &amp; identité visuelle</span>
          <span>Supports de communication</span>
        </div>
      </div>

      <div class="hero__visual reveal">
        <div class="portrait">
          <div class="portrait__frame">
            <img
              v-if="profile.photo"
              :src="profile.photo"
              :alt="`Portrait de ${profile.firstName} ${profile.lastName}, designer graphique`"
              class="portrait__img"
              width="900"
              height="1125"
              fetchpriority="high"
            />
            <div v-else class="portrait__fallback" aria-hidden="true">
              <span class="portrait__circle"></span>
              <span class="portrait__grid"></span>
              <span class="portrait__initial">N</span>
              <span class="portrait__caption">
                <strong>Noé Art Conception</strong>
                <span>Designer graphique</span>
              </span>
            </div>
          </div>

          <span class="portrait__badge">
            <img
              :src="profile.logo"
              :alt="`Logo ${profile.brand}`"
              width="256"
              height="256"
            />
          </span>

          <p class="portrait__tag">
            <span class="portrait__dot" aria-hidden="true"></span>
            Disponible pour vos projets
          </p>
        </div>
      </div>
    </div>

    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <template v-for="copy in 2" :key="copy">
          <span v-for="item in marqueeItems" :key="`${copy}-${item}`" class="marquee__item">
            {{ item }}
            <span class="marquee__star">✳</span>
          </span>
        </template>
      </div>
    </div>
  </section>
</template>

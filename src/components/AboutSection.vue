<script setup>
import { profile } from '../data/content.js'
</script>

<template>
  <section id="a-propos" class="section about">
    <div class="container">
      <p class="section-label reveal">
        <span class="section-label__index">01</span>
        À propos
      </p>

      <div class="about__grid">
        <div class="about__intro reveal">
          <h2 class="section-title reveal reveal--mask">
            Le design au service de la communication.
          </h2>
          <span class="about__bar" aria-hidden="true"></span>
          <p class="about__signature">
            {{ profile.firstName }} {{ profile.lastName }}<br />
            <span>{{ profile.brand }}</span>
          </p>

          <figure v-if="profile.aboutPhoto" class="about__photo reveal">
            <img
              :src="profile.aboutPhoto"
              :alt="`${profile.firstName} ${profile.lastName} dans son espace de travail`"
              width="900"
              height="1125"
              loading="lazy"
            />
          </figure>
        </div>

        <div class="about__content">
          <div class="about__bio">
            <p
              v-for="(paragraph, index) in profile.bio"
              :key="index"
              class="reveal"
              :class="{ 'about__lead': index === 0 }"
            >
              {{ paragraph }}
            </p>
          </div>

          <dl class="facts">
            <div v-for="(fact, index) in profile.facts" :key="fact.label" class="fact reveal" :data-delay="index * 90">
              <dt>{{ fact.label }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

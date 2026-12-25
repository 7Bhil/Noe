<script setup>
import { contact, services } from '../data/content.js'

const service = services[0]

function whatsappUrl(domain) {
  const text = encodeURIComponent(
    `Bonjour Noé, je souhaite discuter d'un projet en ${domain.toLowerCase()}.`,
  )
  return `${contact.whatsapp}?text=${text}`
}
</script>

<template>
  <section id="service" class="section services">
    <div class="container">
      <p class="section-label section-label--light reveal">
        <span class="section-label__index">02</span>
        Service
      </p>

      <div class="services__grid">
        <h2 class="services__title reveal reveal--mask">
          Création de
          <span class="services__accent">logo</span>
          visuel
        </h2>

        <div class="services__aside reveal">
          <p class="services__desc">{{ service.description }}</p>
          <a
            :href="contact.whatsapp"
            class="btn btn--blue"
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuter de mon logo
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <ul class="domains" aria-label="Domaines de création">
        <li v-for="(domain, index) in service.domains" :key="domain" class="reveal" :data-delay="index * 55">
          <a
            :href="whatsappUrl(domain)"
            class="domains__item"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Discuter d'un projet en ${domain} sur WhatsApp`"
          >
            <span class="domains__index">0{{ index + 1 }}</span>
            <span class="domains__name">{{ domain }}</span>
            <span class="domains__arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

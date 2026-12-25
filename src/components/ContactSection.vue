<script setup>
import { contact, profile } from '../data/content.js'
import SocialIcon from './SocialIcon.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="contact">
    <div class="container">
      <p class="section-label reveal">
        <span class="section-label__index">04</span>
        Contact
      </p>

      <h2 class="contact__title reveal reveal--mask">
        Parlons de<br />
        votre <span class="contact__title-accent">projet</span><span aria-hidden="true">.</span>
      </h2>

      <div class="contact__grid">
        <div class="contact__channels">
          <a :href="`mailto:${contact.email}`" class="channel reveal">
            <span class="channel__label">E-mail</span>
            <span class="channel__value">{{ contact.email }}</span>
            <span class="channel__arrow" aria-hidden="true">↗</span>
          </a>
          <a :href="contact.phoneHref" class="channel reveal">
            <span class="channel__label">Appel</span>
            <span class="channel__value">{{ contact.phoneDisplay }}</span>
            <span class="channel__arrow" aria-hidden="true">↗</span>
          </a>
          <a
            :href="contact.whatsapp"
            class="channel reveal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="channel__label">WhatsApp</span>
            <span class="channel__value">{{ contact.phoneDisplay }}</span>
            <span class="channel__arrow" aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="contact__socials reveal">
          <p class="contact__socials-title">Sur les réseaux</p>
          <ul class="socials">
            <li v-for="social in contact.socials" :key="social.name">
              <a
                :href="social.url"
                class="social"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${social.name} — ${social.handle}`"
              >
                <span class="social__icon"><SocialIcon :name="social.icon" /></span>
                <span class="social__text">
                  <strong>{{ social.name }}</strong>
                  <span>{{ social.handle }}</span>
                </span>
                <span class="social__arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer">
        <p>© {{ year }} {{ profile.brand }} — Tous droits réservés.</p>
        <p>{{ profile.location }}</p>
        <a href="#accueil" class="footer__top">Haut de page ↑</a>
      </div>
    </div>
  </footer>
</template>

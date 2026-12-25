<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { profile } from '../data/content.js'

const links = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Service', href: '#service' },
  { label: 'Projets', href: '#projets' },
  { label: 'Contact', href: '#contact' },
]

const menuOpen = ref(false)
const activeSection = ref('accueil')
let observer

function closeMenu() {
  menuOpen.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    closeMenu()
  }
}

watch(menuOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  const sections = links
    .map((link) => document.querySelector(link.href))
    .filter(Boolean)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
  )

  sections.forEach((section) => observer.observe(section))
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  observer?.disconnect()
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <a href="#accueil" class="brand" aria-label="Noé Art Conception — retour à l'accueil">
        <img
          :src="profile.logoMark"
          alt=""
          class="brand__mark"
          width="115"
          height="120"
        />
        <span class="brand__text">
          <span class="brand__name">Noé Art Conception</span>
          <span class="brand__sub">Designer graphique</span>
        </span>
      </a>

      <nav
        id="menu-principal"
        class="nav"
        :class="{ 'nav--open': menuOpen }"
        aria-label="Navigation principale"
      >
        <ul class="nav__list">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="nav__link"
              :class="{ 'is-active': activeSection === link.href.slice(1) }"
              :aria-current="activeSection === link.href.slice(1) ? 'page' : undefined"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
        <a href="#contact" class="btn btn--dark nav__cta" @click="closeMenu">
          Me contacter
          <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <button
        class="burger"
        :class="{ 'is-open': menuOpen }"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="menu-principal"
        :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

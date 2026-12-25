<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ContactSection from './components/ContactSection.vue'

const progressBar = ref(null)

let observer
let onScroll
let ticking = false
const timers = new Set()
const pending = new Set()

function reveal(el) {
  if (!pending.has(el)) return
  pending.delete(el)
  observer?.unobserve(el)

  const delay = Number(el.dataset.delay || 0)
  if (delay > 0) {
    const timer = setTimeout(() => {
      el.classList.add('is-visible')
      timers.delete(timer)
    }, delay)
    timers.add(timer)
  } else {
    el.classList.add('is-visible')
  }
}

onMounted(() => {
  const elements = document.querySelectorAll('.reveal')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const hero = document.getElementById('accueil')

  const updateScroll = () => {
    ticking = false
    const max = document.documentElement.scrollHeight - window.innerHeight
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    if (progressBar.value) {
      progressBar.value.style.transform = `scaleX(${progress})`
    }
    if (hero && !reduceMotion) {
      const offset = Math.min(window.scrollY, hero.offsetHeight)
      hero.style.setProperty('--hero-scroll', `${offset}px`)
    }

    // Filet de sécurité : révèle aussi les éléments atteints ou dépassés
    // lors d'un saut d'ancre ou d'un défilement très rapide.
    if (pending.size) {
      const limit = window.innerHeight * 0.95
      for (const el of [...pending]) {
        const rect = el.getBoundingClientRect()
        if (rect.top < limit || rect.bottom < 0) reveal(el)
      }
    }
  }

  onScroll = () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(updateScroll)
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })

  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    updateScroll()
    return
  }

  document.documentElement.classList.add('reveal-ready')
  elements.forEach((el) => pending.add(el))

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          reveal(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px 40px 0px', threshold: 0.01 },
  )

  elements.forEach((el) => observer.observe(el))
  updateScroll()
})

onBeforeUnmount(() => {
  observer?.disconnect()
  timers.forEach((timer) => clearTimeout(timer))
  timers.clear()
  pending.clear()
  if (onScroll) {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
})
</script>

<template>
  <div class="scroll-progress" aria-hidden="true">
    <span ref="progressBar" class="scroll-progress__bar"></span>
  </div>
  <a href="#accueil" class="skip-link">Aller au contenu</a>
  <SiteHeader />
  <main>
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <ProjectsSection />
  </main>
  <ContactSection />
</template>

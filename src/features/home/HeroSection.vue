<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { profile } from '@/content/profile'

const section = ref<HTMLElement | null>(null)
let context: gsap.Context | undefined

onMounted(() => {
  if (!section.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  context = gsap.context(() => {
    gsap.from('[data-hero]', {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
    })
  }, section.value)
})

onBeforeUnmount(() => context?.revert())
</script>

<template>
  <section id="accueil" ref="section" class="hero-section">
    <div class="hero-copy">
      <p data-hero class="eyebrow">Développement × Football</p>
      <h1 data-hero>{{ profile.name }}</h1>
      <p data-hero class="hero-tagline">
        Deux passions.<br /><strong>Un même état d’esprit.</strong>
      </p>
      <p data-hero class="hero-role">{{ profile.role }}</p>
      <div data-hero class="hero-actions">
        <a class="button button-primary" href="#profil">Découvrir mon parcours</a>
        <a class="button button-secondary" href="#contact">Me contacter</a>
      </div>
    </div>
    <figure data-hero class="hero-portrait">
      <img class="hero-image" :src="profile.photo" :alt="profile.photoAlt" fetchpriority="high" />
    </figure>
  </section>
</template>

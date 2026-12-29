<script setup lang="ts">
import { profile, socialLinks } from '@/content/profile'
</script>

<template>
  <section id="contact" class="contact-section" data-reveal>
    <p class="eyebrow">Me contacter</p>
    <h2>Construisons la suite.</h2>
    <p>Vous souhaitez échanger sur un projet, une opportunité ou mon parcours ?</p>
    <div class="contact-actions">
      <a
        v-for="link in socialLinks"
        :key="link.label"
        class="button button-secondary"
        :href="link.href"
        :target="link.external ? '_blank' : undefined"
        :rel="link.external ? 'noopener noreferrer' : undefined"
      >
        {{ link.label }}
      </a>
      <a class="contact-email" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
    </div>
  </section>
</template>

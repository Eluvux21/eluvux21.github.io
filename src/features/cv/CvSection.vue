<script setup lang="ts">
import { cvPdfUrl } from '@/content/cv'
</script>

<template>
  <section id="cv" class="section cv-section" data-reveal>
    <header class="section-heading">
      <p class="eyebrow">Mon CV</p>
      <h2>Mon parcours au format PDF.</h2>
    </header>
    <iframe
      class="cv-pdf-viewer"
      :src="cvPdfUrl"
      title="CV d’Erwan Lepron au format PDF"
      loading="lazy"
    />
    <p class="cv-fallback">
      <a :href="cvPdfUrl" target="_blank" rel="noopener noreferrer">
        Ouvrir le CV dans un nouvel onglet
      </a>
    </p>
  </section>
</template>

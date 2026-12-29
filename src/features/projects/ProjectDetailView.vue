<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '@/content/projects'

const route = useRoute()
const project = computed(() => projects.find((item) => item.id === route.params.id))
</script>

<template>
  <section v-if="project" class="detail-view">
    <RouterLink class="back-link" to="/#projets">← Tous les projets</RouterLink>
    <div v-if="project.logo" class="brand-logo-frame detail-project-logo">
      <img :src="project.logo" :alt="`Logo ${project.name}`" />
    </div>
    <div v-else class="project-logo-placeholder detail-project-placeholder" aria-hidden="true">
      {{ project.name.slice(0, 2).toUpperCase() }}
    </div>
    <p class="eyebrow">{{ project.category }}</p>
    <h1>{{ project.name }}</h1>
    <p class="detail-summary">{{ project.summary }}</p>
    <div class="detail-grid">
      <div>
        <h2>Contexte</h2>
        <p>{{ project.context }}</p>
        <h2>Démarche</h2>
        <p>{{ project.description }}</p>
        <p>{{ project.approach }}</p>
      </div>
      <div>
        <h2>Axes de travail</h2>
        <ul>
          <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </div>
    </div>
    <div class="tag-list" aria-label="Domaines mobilisés">
      <span v-for="technology in project.technologies" :key="technology">{{ technology }}</span>
    </div>
  </section>
  <section v-else class="detail-view">
    <h1>Projet introuvable</h1>
    <RouterLink class="button button-primary" to="/#projets">Retour aux projets</RouterLink>
  </section>
</template>

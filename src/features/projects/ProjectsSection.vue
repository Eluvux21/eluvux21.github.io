<script setup lang="ts">
import { projects } from '@/content/projects'
</script>

<template>
  <section id="projets" class="section" data-reveal>
    <header class="section-heading">
      <p class="eyebrow">Mes projets</p>
      <h2>Construire, tester,<br />faire progresser.</h2>
    </header>
    <div class="projects-grid">
      <RouterLink
        v-for="(project, index) in projects"
        :key="project.id"
        :to="`/projets/${project.id}`"
        :class="['project-card', project.accent]"
      >
        <div class="project-card-top">
          <span class="project-index">0{{ index + 1 }}</span>
          <div v-if="project.logo" class="brand-logo-frame project-logo">
            <img :src="project.logo" :alt="`Logo ${project.name}`" />
          </div>
          <div v-else class="project-logo-placeholder" aria-hidden="true">
            {{ project.name.slice(0, 2).toUpperCase() }}
          </div>
        </div>
        <p>{{ project.category }}</p>
        <h3>{{ project.name }}</h3>
        <p class="project-card-summary">{{ project.summary }}</p>
        <ul class="project-highlights" aria-label="Fonctionnalités principales">
          <li v-for="feature in project.features.slice(0, 4)" :key="feature">{{ feature }}</li>
        </ul>
        <div class="project-tech" aria-label="Technologies principales">
          <span v-for="technology in project.technologies.slice(0, 4)" :key="technology">
            {{ technology }}
          </span>
        </div>
        <span class="project-link">Découvrir le projet →</span>
      </RouterLink>
    </div>
  </section>
</template>

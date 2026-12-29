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
    <div v-if="project.logo" :class="['detail-project-banner', project.accent]">
      <div class="brand-logo-frame detail-project-logo">
        <img :src="project.logo" :alt="`Logo ${project.name}`" />
      </div>
    </div>
    <div v-else class="project-logo-placeholder detail-project-placeholder" aria-hidden="true">
      {{ project.name.slice(0, 2).toUpperCase() }}
    </div>
    <p class="eyebrow">{{ project.category }}</p>
    <h1>{{ project.name }}</h1>
    <p class="detail-summary">{{ project.summary }}</p>
    <p v-if="project.status" class="detail-status">{{ project.status }}</p>

    <div class="detail-overview">
      <article>
        <h2>Présentation générale</h2>
        <p>{{ project.description }}</p>
        <p>{{ project.approach }}</p>
      </article>
      <article v-if="project.users">
        <h2>Utilisateurs ciblés</h2>
        <ul>
          <li v-for="user in project.users" :key="user">{{ user }}</li>
        </ul>
      </article>
    </div>

    <div v-if="project.problem" class="detail-section">
      <h2>Problématique métier</h2>
      <p>{{ project.problem }}</p>
    </div>

    <div v-if="project.objectives" class="detail-section">
      <h2>Objectifs du produit</h2>
      <ol class="detail-objectives">
        <li v-for="objective in project.objectives" :key="objective">{{ objective }}</li>
      </ol>
    </div>

    <div class="detail-section">
      <h2>Fonctionnalités principales</h2>
      <div class="detail-feature-grid">
        <article v-for="(feature, index) in project.features" :key="feature">
          <span>0{{ index + 1 }}</span>
          <h3>{{ feature }}</h3>
        </article>
      </div>
    </div>

    <section v-if="project.umlPhase" class="detail-section uml-section">
      <p class="eyebrow">Phase 1 : Concevoir</p>
      <h2>{{ project.umlPhase.title }}</h2>
      <p>{{ project.umlPhase.description }}</p>
      <p><strong>Outil :</strong> {{ project.umlPhase.tool }}</p>
      <ul>
        <li v-for="item in project.umlPhase.work" :key="item">{{ item }}</li>
      </ul>
    </section>

    <div v-if="project.technologyGroups" class="detail-section">
      <h2>Technologies utilisées</h2>
      <div class="technology-grid">
        <article v-for="group in project.technologyGroups" :key="group.title">
          <h3>{{ group.title }}</h3>
          <div class="tag-list">
            <span v-for="technology in group.items" :key="technology">{{ technology }}</span>
          </div>
        </article>
      </div>
    </div>

    <div v-if="project.architecture" class="detail-section">
      <h2>Architecture technique</h2>
      <ul class="detail-bullets">
        <li v-for="item in project.architecture" :key="item">{{ item }}</li>
      </ul>
    </div>

    <div v-if="project.roles" class="detail-section">
      <h2>Mon rôle et mes contributions</h2>
      <div class="role-grid">
        <article v-for="role in project.roles" :key="role.title">
          <h3>{{ role.title }}</h3>
          <ul>
            <li v-for="item in role.items" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>

    <div v-if="project.business" class="detail-section">
      <h2>Dimension produit et business</h2>
      <p v-for="item in project.business" :key="item">{{ item }}</p>
    </div>

    <div v-if="project.skills" class="detail-section">
      <h2>Compétences mobilisées</h2>
      <div class="tag-list">
        <span v-for="skill in project.skills" :key="skill">{{ skill }}</span>
      </div>
    </div>

    <div v-if="project.gallery" class="detail-section">
      <h2>Galerie</h2>
      <div class="detail-gallery">
        <figure v-for="image in project.gallery" :key="image.src">
          <img :src="image.src" :alt="image.alt" loading="lazy" />
          <figcaption v-if="image.caption">{{ image.caption }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
  <section v-else class="detail-view">
    <h1>Projet introuvable</h1>
    <RouterLink class="button button-primary" to="/#projets">Retour aux projets</RouterLink>
  </section>
</template>

<script setup lang="ts">
import { footballExperiences } from '@/content/football'
</script>

<template>
  <section id="football" class="section football-section" data-reveal>
    <div class="football-heading">
      <p class="eyebrow">Le football</p>
      <h2>Du terrain<br />à la transmission.</h2>
      <p>Un parcours de joueur et d’éducateur, construit au fil de responsabilités différentes.</p>
    </div>
    <aside class="football-milestone" aria-label="Début de mon parcours d’entraîneur">
      <p class="milestone-age"><strong>16</strong><span>ans</span></p>
      <div>
        <p class="eyebrow">Mes premières responsabilités</p>
        <h3>Responsable d’une catégorie U6/U7</h3>
        <p>
          Dès ma première saison au FC Villemoisson, j’encadrais une vingtaine d’enfants de 5 à 6
          ans. J’ai appris à préparer les séances, organiser les activités et communiquer avec les
          familles.
        </p>
      </div>
    </aside>
    <div class="football-stories">
      <article
        v-for="experience in footballExperiences"
        :key="experience.id"
        class="football-story"
      >
        <header class="football-story-header">
          <div
            class="brand-logo-frame football-logo"
            :class="{ 'football-logo-district': experience.id === 'selection-essonne-futsal' }"
          >
            <img :src="experience.logo" :alt="`Logo ${experience.organization}`" />
          </div>
          <div>
            <p class="card-period">{{ experience.period }}</p>
            <h3>{{ experience.role }}</h3>
            <p class="football-organization">{{ experience.organization }}</p>
          </div>
        </header>
        <p v-if="experience.category" class="football-category">{{ experience.category }}</p>
        <p v-if="experience.level" class="football-level">{{ experience.level }}</p>
        <p class="football-description">{{ experience.description }}</p>
        <div v-if="experience.responsibilities.length" class="football-responsibilities">
          <h4>Responsabilités</h4>
          <ul>
            <li v-for="responsibility in experience.responsibilities" :key="responsibility">
              {{ responsibility }}
            </li>
          </ul>
        </div>
        <ul v-if="experience.highlights.length" class="football-highlights">
          <li v-for="highlight in experience.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

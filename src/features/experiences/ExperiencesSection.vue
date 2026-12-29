<script setup lang="ts">
import { professionalExperiences } from '@/content/experiences'
</script>

<template>
  <section id="experiences" class="section" data-reveal>
    <header class="section-heading">
      <p class="eyebrow">Expériences professionnelles et associatives</p>
      <h2>Développer,<br />transmettre, représenter.</h2>
    </header>
    <div class="experience-timeline">
      <article
        v-for="(experience, index) in professionalExperiences"
        :key="experience.id"
        class="experience"
      >
        <div class="timeline-marker">
          <span>0{{ index + 1 }}</span>
        </div>
        <div class="experience-card">
          <div class="experience-heading">
            <div v-if="experience.logo" class="brand-logo-frame experience-logo">
              <img :src="experience.logo" :alt="`Logo ${experience.company}`" />
            </div>
            <div v-else class="experience-logo-placeholder" aria-hidden="true">
              {{ experience.company.slice(0, 2).toUpperCase() }}
            </div>
            <div class="experience-heading-copy">
              <div class="experience-meta">
                <p>{{ experience.period }}</p>
                <p>{{ experience.team }} · {{ experience.company }}</p>
              </div>
              <h3>{{ experience.role }}</h3>
            </div>
          </div>
          <p class="experience-context">{{ experience.context }}</p>
          <div class="experience-columns">
            <div>
              <h4>Missions</h4>
              <ul>
                <li v-for="mission in experience.missions" :key="mission">{{ mission }}</li>
              </ul>
            </div>
            <div>
              <h4>Réalisations</h4>
              <ul>
                <li v-for="achievement in experience.achievements" :key="achievement">
                  {{ achievement }}
                </li>
              </ul>
            </div>
          </div>
          <div v-if="experience.technologies.length" class="tag-list" aria-label="Technologies">
            <span v-for="technology in experience.technologies" :key="technology">{{
              technology
            }}</span>
          </div>
          <div class="tag-list" aria-label="Compétences mobilisées">
            <span v-for="skill in experience.skills" :key="skill">{{ skill }}</span>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

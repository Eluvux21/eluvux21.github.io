<script setup lang="ts">
import { certificationGroups, education } from '@/content/education'
</script>

<template>
  <section id="formation" class="section" data-reveal>
    <header class="section-heading">
      <p class="eyebrow">Mon parcours</p>
      <h2>Apprendre en faisant.</h2>
    </header>
    <div class="education-grid">
      <article v-for="item in education" :key="item.id" :class="['education-card', item.accent]">
        <div class="education-card-heading">
          <div
            :class="[
              'brand-logo-frame',
              'education-logo',
              { 'education-logo-wide': item.id === 'universite-laval' },
            ]"
          >
            <img :src="item.logo" :alt="`Logo ${item.institution}`" />
          </div>
          <p class="card-period">{{ item.period }}</p>
        </div>
        <h3>{{ item.institution }}</h3>
        <p class="card-title">{{ item.title }}</p>
        <p>{{ item.description }}</p>
        <p class="card-status">{{ item.status }}</p>
        <ul>
          <li v-for="highlight in item.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </article>
    </div>
    <div class="certification-groups">
      <article
        v-for="group in certificationGroups"
        :key="group.id"
        :class="['education-card', { red: group.id === 'fff' }]"
      >
        <div class="education-card-heading">
          <div class="brand-logo-frame education-logo">
            <img :src="group.logo" :alt="group.logoAlt" />
          </div>
          <p class="card-period">Certifications</p>
        </div>
        <h3>{{ group.title }}</h3>
        <ul>
          <li v-for="certification in group.certifications" :key="certification.id">
            {{ certification.title }}
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

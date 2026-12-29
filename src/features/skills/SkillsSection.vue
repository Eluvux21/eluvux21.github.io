<script setup lang="ts">
import { languages, skills } from '@/content/skills'

const technical = skills.filter((skill) => skill.category === 'technique')
const human = skills.filter((skill) => skill.category === 'humaine')
</script>

<template>
  <section id="competences" class="section" data-reveal>
    <header class="section-heading">
      <p class="eyebrow">Mes compétences</p>
      <h2>Technique et humain.</h2>
    </header>
    <div class="skills-grid">
      <div>
        <h3>Compétences techniques</h3>
        <article v-for="skill in technical" :key="skill.name" class="skill-row blue">
          <strong>{{ skill.name }}</strong>
          <p>{{ skill.detail }}</p>
        </article>
      </div>
      <div>
        <h3>Savoir-être</h3>
        <article v-for="skill in human" :key="skill.name" class="skill-row red">
          <strong>{{ skill.name }}</strong>
          <p>{{ skill.detail }}</p>
        </article>
      </div>
    </div>
    <section class="language-section" aria-labelledby="language-heading">
      <header>
        <p class="eyebrow">Langues</p>
        <h3 id="language-heading">Communiquer au-delà des frontières.</h3>
      </header>
      <ul class="language-list">
        <li v-for="language in languages" :key="language.name">
          <div>
            <strong>{{ language.name }}</strong>
            <span>{{ language.level }}</span>
          </div>
          <p v-if="language.detail">{{ language.detail }}</p>
        </li>
      </ul>
    </section>
  </section>
</template>

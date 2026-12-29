<script setup lang="ts">
import { ref } from 'vue'
import { useReveal } from '@/composables/useReveal'
import HeroSection from '@/features/home/HeroSection.vue'
import ProfileSection from '@/features/about/ProfileSection.vue'
import EducationSection from '@/features/education/EducationSection.vue'
import ExperiencesSection from '@/features/experiences/ExperiencesSection.vue'
import FootballSection from '@/features/football/FootballSection.vue'
import ProjectsSection from '@/features/projects/ProjectsSection.vue'
import InternationalSection from '@/features/international/InternationalSection.vue'
import SkillsSection from '@/features/skills/SkillsSection.vue'
import CvSection from '@/features/cv/CvSection.vue'
import ContactSection from '@/features/contact/ContactSection.vue'

const view = ref<HTMLElement | null>(null)
useReveal(view)
</script>

<template>
  <div ref="view">
    <HeroSection />
    <ProfileSection />
    <EducationSection />
    <ExperiencesSection />
    <FootballSection />
    <section class="lessons-section" data-reveal>
      <p class="eyebrow">Ce que le terrain m’a appris</p>
      <div class="lesson-grid">
        <article>
          <span>01</span>
          <h3>Décider sous pression</h3>
          <p>Lire la situation, choisir vite et assumer la décision.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Faire grandir un collectif</h3>
          <p>Créer un cadre où chacun comprend son rôle et peut progresser.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Transmettre avec précision</h3>
          <p>Adapter son langage, ses attentes et ses conseils à chaque personne.</p>
        </article>
        <article>
          <span>04</span>
          <h3>S’adapter à chaque profil</h3>
          <p>Ajuster les exercices et l’accompagnement aux besoins de chacun.</p>
        </article>
        <article>
          <span>05</span>
          <h3>Préparer avec rigueur</h3>
          <p>Anticiper les séances, les matchs et les besoins du groupe.</p>
        </article>
        <article>
          <span>06</span>
          <h3>Rebondir après les erreurs</h3>
          <p>Analyser ce qui n’a pas fonctionné et continuer à progresser ensemble.</p>
        </article>
      </div>
    </section>
    <ProjectsSection />
    <InternationalSection />
    <SkillsSection />
    <CvSection />
    <ContactSection />
  </div>
</template>

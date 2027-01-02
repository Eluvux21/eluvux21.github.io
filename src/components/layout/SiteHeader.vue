<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const links = [
  ['accueil', 'Accueil'],
  ['profil', 'Qui suis-je ?'],
  ['formation', 'Mon parcours'],
  ['experiences', 'Expériences'],
  ['projets', 'Projets'],
  ['football', 'Football'],
  ['competences', 'Compétences'],
  ['cv', 'Mon CV'],
  ['contact', 'Contact'],
]

function closeMenu() {
  open.value = false
}
</script>

<template>
  <header class="site-header">
    <RouterLink class="brand" to="/" aria-label="Retour à l’accueil">EL<span>.</span></RouterLink>
    <button
      class="menu-button"
      type="button"
      :aria-expanded="open"
      aria-controls="navigation-principale"
      @click="open = !open"
    >
      {{ open ? 'Fermer' : 'Menu' }}
    </button>
    <nav id="navigation-principale" :class="{ open }" aria-label="Navigation principale">
      <RouterLink
        v-for="[id, label] in links"
        :key="id"
        :to="id === 'accueil' ? '/' : `/#${id}`"
        @click="closeMenu"
      >
        {{ label }}
      </RouterLink>
    </nav>
  </header>
</template>

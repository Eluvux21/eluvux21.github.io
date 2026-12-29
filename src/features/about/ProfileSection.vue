<script setup lang="ts">
import { profile } from '@/content/profile'
</script>

<template>
  <section id="profil" class="section section-editorial" data-reveal>
    <div>
      <p class="eyebrow">Qui suis-je ?</p>
      <h2>Une double curiosité,<br />une même exigence.</h2>
    </div>
    <div class="editorial-copy">
      <p class="lead">Je m’appelle {{ profile.name }}.</p>
      <p>
        Je suis étudiant en ingénierie logicielle à Epitech Paris, promotion 2028. Je poursuis une
        année universitaire à l’Université Laval, au Québec.
      </p>
      <p>
        Je m’intéresse au développement backend, à la conception logicielle, au développement Web, à
        l’architecture et à l’infrastructure. J’accorde autant d’importance à la gestion de projet
        qu’à l’entrepreneuriat.
      </p>
      <p>
        En parallèle, je suis engagé dans le football depuis de nombreuses années. Après avoir
        évolué comme gardien de but, j’ai pris une place d’entraîneur auprès de différentes
        catégories.
      </p>
      <ul class="interest-list" aria-label="Centres d’intérêt">
        <li v-for="interest in profile.sports" :key="interest">{{ interest }}</li>
      </ul>
    </div>
  </section>
</template>

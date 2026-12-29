<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
</script>

<template>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <SiteHeader />
  <main id="contenu">
    <RouterView />
  </main>
  <SiteFooter />
</template>

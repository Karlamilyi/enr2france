<template>
  <div class="min-h-screen flex flex-col">
    <TopBanner />
    <NavBar :bannerHeight="44" />
    <main class="flex-grow">
      <router-view />
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import TopBanner from './components/TopBanner.vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
</script>

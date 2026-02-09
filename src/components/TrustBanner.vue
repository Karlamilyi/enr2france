<template>
  <section class="bg-gray-50 py-4 sm:py-6 border-y border-gray-200">
    <div class="section-container">
      <div class="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-16 opacity-60">
        <span class="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wider">Ils nous font confiance</span>
        <div class="flex items-center gap-4 xs:gap-6 sm:gap-8 md:gap-12 flex-wrap justify-center">
          <span v-for="client in clients" :key="client" class="text-gray-400 font-heading font-semibold text-sm xs:text-base sm:text-lg">
            {{ client }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const clients = [
  'Collectivités',
  'Communes',
  'PME & ETI',
  'Industrie',
  'Commerce',
  'Santé',
  'Immobilier',
]
</script>

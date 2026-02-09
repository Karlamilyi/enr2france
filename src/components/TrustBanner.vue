<template>
  <section class="bg-gray-50 py-6 border-y border-gray-200">
    <div class="section-container">
      <div class="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
        <span class="text-sm font-medium text-gray-500 uppercase tracking-wider">Ils nous font confiance</span>
        <div class="flex items-center gap-8 md:gap-12 flex-wrap justify-center">
          <span v-for="client in clients" :key="client" class="text-gray-400 font-heading font-semibold text-lg">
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

<template>
  <section id="clients" class="py-20 md:py-28 bg-white">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Nos clients</span>
        <h2 class="section-title mb-4">Qui accompagnons-nous ?</h2>
        <p class="section-subtitle mx-auto">
          Collectivités et entreprises nous font confiance pour optimiser leurs dépenses énergétiques et récupérer les trop-perçus.
        </p>
      </div>

      <!-- Client types -->
      <div class="grid md:grid-cols-2 gap-8 mb-16">
        <!-- Collectivités -->
        <article class="card group hover:-translate-y-2">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
              <span class="text-2xl">🏛️</span>
            </div>
            <div>
              <h3 class="text-xl font-bold font-heading text-gray-900">Collectivités</h3>
              <p class="text-sm text-gray-500">Mairies, syndicats intercommunaux, métropoles</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in collectiviteTags" :key="tag"
                  class="bg-primary-50 text-primary-700 text-sm px-3 py-1 rounded-full font-medium">
              {{ tag }}
            </span>
          </div>
        </article>

        <!-- Entreprises -->
        <article class="card group hover:-translate-y-2">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-100 to-accent-200 flex items-center justify-center">
              <span class="text-2xl">🏢</span>
            </div>
            <div>
              <h3 class="text-xl font-bold font-heading text-gray-900">Entreprises</h3>
              <p class="text-sm text-gray-500">PME, ETI et grands groupes</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in entrepriseTags" :key="tag"
                  class="bg-accent-50 text-accent-700 text-sm px-3 py-1 rounded-full font-medium">
              {{ tag }}
            </span>
          </div>
        </article>
      </div>

      <!-- Sectors -->
      <div>
        <h3 class="text-center text-lg font-semibold text-gray-700 mb-8">Nous intervenons dans tous les secteurs</h3>
        <div class="flex flex-wrap justify-center gap-4 md:gap-6">
          <div v-for="(sector, index) in sectors" :key="index"
               class="flex items-center gap-3 bg-gray-50 rounded-xl px-5 py-3 border border-gray-100">
            <span class="text-xl">{{ sector.icon }}</span>
            <span class="text-gray-700 font-medium">{{ sector.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const collectiviteTags = ['Bâtiments publics', 'Éclairage public', 'Équipements sportifs', 'Écoles', 'Médiathèques']
const entrepriseTags = ['Bureaux', 'Sites industriels', 'Entrepôts logistiques', 'Commerces', 'Hôtels']

const sectors = [
  { icon: '🏭', name: 'Industrie' },
  { icon: '🎓', name: 'Éducation' },
  { icon: '🏥', name: 'Santé' },
  { icon: '🛒', name: 'Commerce' },
  { icon: '🏨', name: 'Hôtellerie' },
  { icon: '🌾', name: 'Agriculture' },
]
</script>

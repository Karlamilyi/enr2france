<template>
  <section id="resultats" class="py-20 md:py-28 bg-gray-50">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Résultats</span>
        <h2 class="section-title mb-4">Des résultats concrets</h2>
        <p class="section-subtitle mx-auto">
          Découvrez les économies que nous avons générées pour nos clients grâce à nos audits énergétiques approfondis.
        </p>
      </div>

      <!-- Result cards -->
      <div class="grid md:grid-cols-3 gap-6 md:gap-8 mb-16">
        <article v-for="(result, index) in results" :key="index"
                 class="card relative overflow-hidden group hover:-translate-y-2">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500"></div>
          <span class="inline-block bg-primary-50 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            {{ result.type }}
          </span>
          <h3 class="text-lg font-bold font-heading text-gray-900 mb-1">{{ result.location }}</h3>
          <p class="text-sm text-gray-500 mb-6">{{ result.detail }}</p>
          <div class="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-4 text-center">
            <span class="text-sm text-gray-600 block mb-1">Montant récupéré</span>
            <span class="text-3xl md:text-4xl font-bold font-heading text-primary-700">{{ result.amount }}</span>
            <span class="text-sm text-gray-500 block mt-1">sur 5 ans de facturation</span>
          </div>
        </article>
      </div>

      <!-- Global stats -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="(stat, index) in stats" :key="index" class="text-center">
          <div class="text-3xl md:text-4xl font-bold font-heading" :class="stat.color">{{ stat.value }}</div>
          <div class="text-sm text-gray-500 mt-2">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const results = [
  {
    type: 'Collectivité',
    location: 'Commune rurale',
    detail: 'Nouvelle-Aquitaine — 250 hab.',
    amount: '23 190 €',
  },
  {
    type: 'Collectivité',
    location: 'Petite commune',
    detail: 'Occitanie — 6 500 hab.',
    amount: '66 910 €',
  },
  {
    type: 'Entreprise',
    location: 'PME industrielle',
    detail: 'Occitanie — 10 employés',
    amount: '31 500 €',
  },
]

const stats = [
  { value: '500+', label: 'Audits réalisés', color: 'text-primary-600' },
  { value: '87%', label: 'Audits avec remboursement', color: 'text-accent-600' },
  { value: '12%', label: 'Surfacturation moyenne', color: 'text-primary-600' },
  { value: '100%', label: 'Clients satisfaits', color: 'text-accent-600' },
]
</script>

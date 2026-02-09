<template>
  <section class="py-20 md:py-28 bg-white">
    <div class="section-container">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left content -->
        <div>
          <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Zéro risque</span>
          <h2 class="section-title mb-6">Zéro risque,<br />zéro surprise</h2>
          <p class="section-subtitle mb-10">
            Nous nous rémunérons <strong>uniquement au succès</strong> : nous prenons un pourcentage des sommes récupérées à la fin des procédures.
            <strong>Pas de remboursement = pas de frais !</strong>
          </p>

          <a href="#contact" class="btn-primary">
            Demander un audit gratuit
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>

        <!-- Right stats -->
        <div class="grid grid-cols-3 gap-6">
          <div v-for="(item, index) in highlights" :key="index" class="text-center">
            <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4"
                 :class="item.bg">
              <span class="text-3xl md:text-4xl font-bold font-heading" :class="item.color">{{ item.value }}</span>
            </div>
            <span class="text-sm text-gray-600 font-medium">{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const highlights = [
  {
    value: '0€',
    label: 'Frais de dossier',
    bg: 'from-primary-50 to-primary-100',
    color: 'text-primary-700',
  },
  {
    value: '0€',
    label: 'Si pas de remboursement',
    bg: 'from-accent-50 to-accent-100',
    color: 'text-accent-700',
  },
  {
    value: '95%',
    label: 'En autonomie',
    bg: 'from-green-50 to-emerald-100',
    color: 'text-green-700',
  },
]
</script>

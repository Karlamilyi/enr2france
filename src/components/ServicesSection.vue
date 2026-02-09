<template>
  <section id="services" class="py-14 sm:py-20 md:py-28 bg-white">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-6">
        <span class="inline-block text-primary-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Nos services</span>
        <h2 class="section-title mb-3 sm:mb-4">Une expertise complète au service de<br class="hidden md:block" /> votre performance énergétique</h2>
        <p class="section-subtitle mx-auto">
          Chez ENR&nbsp;2&nbsp;FRANCE, nous analysons, décodons et récupérons chaque euro indûment facturé
          afin de transformer vos dépenses énergétiques en véritables leviers d'économies,
          vous permettant de récupérer de la trésorerie.
        </p>
      </div>

      <!-- Service cards -->
      <div class="grid sm:grid-cols-2 gap-4 xs:gap-5 sm:gap-6 md:gap-8 mb-10 sm:mb-16">
        <article v-for="(service, index) in services" :key="index" class="card group hover:sm:-translate-y-2">
          <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br mb-4 sm:mb-6 flex items-center justify-center"
               :class="service.gradient">
            <div class="text-2xl" v-html="service.icon"></div>
          </div>
          <h3 class="text-lg sm:text-xl font-bold font-heading text-gray-900 mb-2 sm:mb-3">{{ service.title }}</h3>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed">{{ service.description }}</p>
          <p v-if="service.extra" class="text-gray-500 text-sm leading-relaxed mt-2 italic">{{ service.extra }}</p>
        </article>
      </div>

      <!-- Bottom banner -->
      <div class="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl sm:rounded-2xl p-5 xs:p-6 sm:p-8 md:p-10 text-center border border-primary-100">
        <p class="text-base sm:text-lg md:text-xl font-heading font-semibold text-gray-800 mb-2">
          Jusqu'à 5 ans de factures analysées. Des remboursements à la clé.
        </p>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Nous identifions les erreurs de facturation et lançons les procédures pour récupérer chaque euro injustement payé.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    icon: '🔍',
    title: "Analyse approfondie de votre historique énergétique",
    description: "Nos équipes auditent jusqu'à 5 ans de facturation pour détecter chaque anomalie tarifaire, contractuelle ou fiscale et engager la récupération des trop-perçus.",
    gradient: 'from-primary-100 to-primary-200',
  },
  {
    icon: '⚠️',
    title: "Détection systématique des anomalies",
    description: "Nous passons au crible l'ensemble de vos contrats et factures : erreurs de consommations, erreurs tarifaires, options contractuelles inadaptées, taxes mal calculées ou surfacturations techniques.",
    extra: "Chaque anomalie détectée devient une opportunité de récupération financière.",
    gradient: 'from-accent-100 to-accent-200',
  },
  {
    icon: '📊',
    title: "Optimisation de vos contrats énergétiques",
    description: "Grâce à l'étude précise de vos courbes de charge et de vos besoins réels, nous déterminons l'offre fournisseur et la structure tarifaire les plus performantes pour réduire durablement vos factures.",
    gradient: 'from-primary-100 to-accent-100',
  },
  {
    icon: '💰',
    title: "Récupération intégrale des montants surfacturés",
    description: "Nos équipes gèrent pour votre compte l'ensemble des procédures administratives, techniques et juridiques auprès des fournisseurs afin d'obtenir le remboursement des trop-perçus identifiés.",
    gradient: 'from-green-100 to-emerald-200',
  },
]
</script>

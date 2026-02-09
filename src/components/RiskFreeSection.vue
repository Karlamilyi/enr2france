<template>
  <section class="py-14 sm:py-20 md:py-28 bg-white">
    <div class="section-container">
      <div class="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
        <!-- Left content -->
        <div>
          <span class="inline-block text-primary-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Zéro risque</span>
          <h2 class="section-title mb-4 sm:mb-6">Une rémunération<br class="hidden xs:block" />exclusivement au succès</h2>
          <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-3 sm:mb-4">
            Notre intervention repose entièrement sur la performance. L'audit est <strong>100&nbsp;% gratuit</strong> :
            nous nous rémunérons uniquement par un pourcentage sur les sommes réellement récupérées à l'issue des procédures.
          </p>
          <div class="bg-primary-50 border border-primary-100 rounded-xl p-4 sm:p-5 mb-4 sm:mb-6">
            <p class="text-primary-800 font-semibold text-base sm:text-lg mb-1 sm:mb-2">
              Aucun remboursement obtenu = aucun frais à votre charge.
            </p>
            <p class="text-primary-700 text-sm leading-relaxed">
              Vous ne prenez donc aucun risque financier : nos intérêts sont totalement alignés sur les vôtres,
              avec un seul objectif commun — récupérer et optimiser chaque euro qui vous est dû.
            </p>
          </div>
          <p class="text-gray-500 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8">
            Nous mettons tout en œuvre, sur les plans technique, administratif et juridique, afin d'obtenir la restitution
            complète des trop-perçus auprès des fournisseurs d'énergie et garantir la défense de vos intérêts
            jusqu'au remboursement final, sans aucun frais pour le client.
          </p>
          <a href="#contact" class="btn-primary">
            Demander un audit gratuit
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>

        <!-- Right highlights -->
        <div class="space-y-4 sm:space-y-6">
          <div v-for="(item, index) in highlights" :key="index"
               class="card flex items-start gap-4 sm:gap-5 hover:sm:-translate-y-1">
            <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br flex items-center justify-center flex-shrink-0"
                 :class="item.bg">
              <span class="text-xl sm:text-2xl md:text-3xl font-bold font-heading" :class="item.color">{{ item.value }}</span>
            </div>
            <div>
              <h3 class="font-bold text-gray-900 mb-0.5 sm:mb-1 text-sm sm:text-base">{{ item.title }}</h3>
              <p class="text-xs sm:text-sm text-gray-500">{{ item.desc }}</p>
            </div>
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
    title: "Audit 100% gratuit",
    desc: "Aucun frais de dossier, aucun engagement initial. L'analyse de vos factures ne vous coûte rien.",
    bg: 'from-primary-50 to-primary-100',
    color: 'text-primary-700',
  },
  {
    value: '0€',
    title: "Aucun frais si pas de résultat",
    desc: "Pas de remboursement obtenu = aucun frais à votre charge. Zéro risque financier.",
    bg: 'from-accent-50 to-accent-100',
    color: 'text-accent-700',
  },
  {
    value: '30%',
    title: "Jusqu'à 30% de trop-perçus",
    desc: "Les montants récupérés peuvent atteindre jusqu'à 30% de vos factures d'énergie.",
    bg: 'from-green-50 to-emerald-100',
    color: 'text-green-700',
  },
  {
    value: '⚖️',
    title: "Sécurisation juridique totale",
    desc: "Les sommes récupérées transitent par le compte CARPA de notre avocat, garantissant transparence et sécurité.",
    bg: 'from-amber-50 to-orange-100',
    color: 'text-amber-700',
  },
]
</script>

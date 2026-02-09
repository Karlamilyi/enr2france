<template>
  <section id="resultats" class="py-14 sm:py-20 md:py-28 bg-gray-50">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-10 sm:mb-16">
        <span class="inline-block text-primary-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Résultats</span>
        <h2 class="section-title mb-3 sm:mb-4">Des résultats concrets pour votre trésorerie</h2>
        <p class="section-subtitle mx-auto">
          Les montants récupérés au titre des trop-perçus peuvent atteindre jusqu'à <strong>30&nbsp;%</strong> de vos factures d'énergie,
          un levier financier loin d'être négligeable. Chaque euro récupéré constitue une opportunité immédiate de renforcer
          la trésorerie des entreprises, des institutions et des collectivités.
        </p>
      </div>

      <!-- Stat highlight -->
      <div class="bg-gradient-to-r from-primary-600 to-accent-700 rounded-2xl sm:rounded-3xl p-5 xs:p-6 sm:p-8 md:p-12 text-center text-white mb-10 sm:mb-16 shadow-xl">
        <p class="text-xs sm:text-sm uppercase tracking-wider text-white/70 mb-2">Résultat de nos audits</p>
        <div class="text-4xl xs:text-5xl md:text-7xl font-bold font-heading mb-2 sm:mb-3">92&nbsp;%</div>
        <p class="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
          de nos clients récupèrent de l'argent… et paient moins ensuite.
        </p>
        <p class="text-sm text-white/70 mt-4 max-w-2xl mx-auto">
          Nous identifions les erreurs de facturation, obtenons les remboursements et optimisons vos contrats
          pour réduire durablement vos prochaines factures pour les années à venir.
        </p>
      </div>

      <!-- 3 pillars -->
      <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4 xs:gap-5 sm:gap-6 md:gap-8 mb-10 sm:mb-16">
        <article class="card relative overflow-hidden group hover:sm:-translate-y-2">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-400"></div>
          <div class="text-2xl sm:text-3xl mb-3 sm:mb-4">⚖️</div>
          <h3 class="text-lg sm:text-xl font-bold font-heading text-gray-900 mb-2 sm:mb-3">Prescription légale de 5 ans</h3>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed">
            Conformément à l'article 2224 du Code civil et à la jurisprudence en vigueur, les entreprises
            et collectivités peuvent obtenir la restitution des trop-perçus facturés par les fournisseurs
            d'énergie sur une période pouvant aller jusqu'à 5 ans.
          </p>
        </article>

        <article class="card relative overflow-hidden group hover:sm:-translate-y-2">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-500 to-accent-400"></div>
          <div class="text-2xl sm:text-3xl mb-3 sm:mb-4">🔬</div>
          <h3 class="text-lg sm:text-xl font-bold font-heading text-gray-900 mb-2 sm:mb-3">Analyse exhaustive</h3>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed">
            Contrôle réglementaire, revue contractuelle, vérification des volumes et des paramètres techniques :
            nous détectons les anomalies de facturation ainsi que les leviers de récupération et d'optimisation.
            Nous auditons également les contrats signés afin de vérifier qu'ils sont pleinement conformes à votre
            situation réelle et à votre profil de consommation.
          </p>
        </article>

        <article class="card relative overflow-hidden group hover:sm:-translate-y-2">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-400"></div>
          <div class="text-2xl sm:text-3xl mb-3 sm:mb-4">🤝</div>
          <h3 class="text-lg sm:text-xl font-bold font-heading text-gray-900 mb-2 sm:mb-3">Nous nous occupons de tout</h3>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed">
            Réclamations, suivi, relances et négociations : nous gérons l'ensemble du processus jusqu'à la
            récupération complète des sommes dues. <strong>Zéro contrainte pour vous.</strong>
          </p>
          <p class="text-gray-500 text-sm leading-relaxed mt-3">
            Nos équipes travaillent en étroite collaboration avec notre département juridique et notre avocat
            spécialisé en droit de l'énergie. Les montants récupérés sont sécurisés et transitent directement
            par le compte CARPA de notre conseil, garantissant une gestion transparente et conforme.
          </p>
        </article>
      </div>

      <!-- Error types -->
      <div class="flex flex-wrap justify-center gap-2 xs:gap-3">
        <span v-for="tag in errorTypes" :key="tag"
              class="bg-white border border-gray-200 text-gray-700 text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium shadow-sm">
          {{ tag }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
const errorTypes = [
  'Erreurs tarifaires',
  'Anomalies contractuelles',
  'Surfacturations techniques',
  'Taxes mal calculées',
  'Options inadaptées',
  'Erreurs de consommation',
]
</script>

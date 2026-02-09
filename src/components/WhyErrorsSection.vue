<template>
  <section class="py-14 sm:py-20 md:py-28 bg-gradient-to-br from-dark-900 via-primary-950 to-dark-800 text-white">
    <div class="section-container">
      <div class="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
        <!-- Left list -->
        <div>
          <span class="inline-block text-primary-300 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Le constat</span>
          <h2 class="text-2xl xs:text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-white mb-4 sm:mb-6">
            Pourquoi tant d'erreurs passent‑elles inaperçues ?
          </h2>

          <ul class="space-y-3 sm:space-y-4">
            <li v-for="(reason, index) in reasons" :key="index" class="flex items-start gap-3 sm:gap-4">
              <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg class="w-4 h-4 sm:w-5 sm:h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
                </svg>
              </div>
              <span class="text-gray-300 text-sm sm:text-base lg:text-lg">{{ reason }}</span>
            </li>
          </ul>
        </div>

        <!-- Right CTA -->
        <div class="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-5 xs:p-6 sm:p-8 md:p-10">
          <div class="text-center mb-5 sm:mb-8">
            <div class="text-4xl sm:text-5xl mb-3 sm:mb-4">💡</div>
            <h3 class="text-xl sm:text-2xl font-bold font-heading text-white mb-3 sm:mb-4">C'est précisément là que nous intervenons</h3>
          </div>

          <p class="text-sm sm:text-base text-gray-300 mb-4 sm:mb-5 leading-relaxed">
            ENR&nbsp;2&nbsp;FRANCE dispose d'outils technologiques avancés et a développé un <strong class="text-white">logiciel unique en France</strong>,
            capable de détecter les erreurs techniques et légales présentes dans les facturations énergétiques.
          </p>

          <p class="text-sm sm:text-base text-gray-300 mb-4 sm:mb-5 leading-relaxed">
            Associant expertise technique, juridique et maîtrise du marché de l'énergie, nos équipes disposent
            du temps et des moyens nécessaires pour analyser en profondeur vos factures et traquer chaque anomalie.
          </p>

          <div class="bg-white/10 rounded-xl p-4 sm:p-5 mb-6 sm:mb-8">
            <p class="text-white font-medium text-xs sm:text-sm leading-relaxed">
              🎯 <strong>Notre mission</strong> : identifier, corriger et récupérer chaque euro indûment facturé,
              tout en sécurisant durablement vos contrats et vos prochaines facturations.
            </p>
          </div>

          <div class="text-center">
            <a href="#contact" class="btn-primary !bg-white !text-primary-700 hover:!bg-gray-100">
              Lancer mon audit gratuit
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const reasons = [
  'Manque chronique de temps et de ressources internes',
  'Outils de contrôle spécialisés souvent coûteux et complexes',
  'Formats de facturation énergétiques difficiles à décrypter',
  'Évolutions fréquentes des grilles tarifaires et réglementaires',
  'Paiements automatisés rarement vérifiés en détail',
  'Manque de lisibilité et de transparence de certains fournisseurs',
]
</script>

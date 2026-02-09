<template>
  <section class="py-20 md:py-28 bg-gradient-to-br from-dark-900 via-primary-950 to-dark-800 text-white">
    <div class="section-container">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left list -->
        <div>
          <span class="inline-block text-primary-300 font-semibold text-sm uppercase tracking-wider mb-4">Le constat</span>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-white mb-6">
            Pourquoi tant d'erreurs passent inaperçues ?
          </h2>

          <ul class="space-y-4">
            <li v-for="(reason, index) in reasons" :key="index" class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg class="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
                </svg>
              </div>
              <span class="text-gray-300 text-lg">{{ reason }}</span>
            </li>
          </ul>
        </div>

        <!-- Right CTA -->
        <div class="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-8 md:p-10 text-center">
          <div class="text-5xl mb-6">💡</div>
          <h3 class="text-2xl font-bold font-heading text-white mb-4">C'est là que nous intervenons</h3>
          <p class="text-gray-300 mb-8 leading-relaxed">
            Nous avons les outils, l'expertise et le temps pour traquer chaque erreur sur vos factures d'énergie.
            Notre technologie d'audit combinée à l'expertise de nos analystes vous garantit un résultat optimal.
          </p>
          <a href="#contact" class="btn-primary !bg-white !text-primary-700 hover:!bg-gray-100">
            Lancer mon audit gratuit
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const reasons = [
  'Manque chronique de temps et de moyens',
  'Outils de contrôle spécifiques très onéreux',
  'Complexité des formats de factures',
  'Modifications fréquentes des tarifications',
  'Paiements automatiques non vérifiés',
  'Manque de clarté des fournisseurs d\'énergie',
]
</script>

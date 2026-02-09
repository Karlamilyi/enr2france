<template>
  <section id="processus" class="py-20 md:py-28 bg-gray-50">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Processus</span>
        <h2 class="section-title mb-4">Comment ça marche ?</h2>
        <p class="section-subtitle mx-auto">
          Un processus simple et transparent pour maximiser vos économies d'énergie, en seulement 4 étapes.
        </p>
      </div>

      <!-- Steps -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <article v-for="(step, index) in steps" :key="index" class="relative">
          <!-- Connector line -->
          <div v-if="index < steps.length - 1" class="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary-300 to-primary-100"></div>

          <div class="card text-center relative">
            <!-- Step number -->
            <div class="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center mb-6 shadow-lg">
              <span class="text-white text-2xl font-bold font-heading">{{ index + 1 }}</span>
            </div>
            <h3 class="text-xl font-bold font-heading text-gray-900 mb-3">{{ step.title }}</h3>
            <p class="text-gray-600 leading-relaxed">{{ step.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: 'Envoyez vos factures',
    description: "Transmettez-nous vos factures de gaz et d'électricité des 5 dernières années en quelques clics. Nous nous occupons du reste.",
  },
  {
    title: 'Analyse approfondie',
    description: 'Nos experts passent au crible chaque ligne de facturation pour détecter les anomalies, erreurs tarifaires et surfacturations.',
  },
  {
    title: 'Rapport détaillé',
    description: "Recevez un rapport complet avec toutes les anomalies détectées et l'estimation précise des montants récupérables.",
  },
  {
    title: 'Remboursement',
    description: 'Nous gérons intégralement les réclamations auprès de vos fournisseurs et vous recevez vos trop-perçus.',
  },
]
</script>

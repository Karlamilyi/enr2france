<template>
  <section id="processus" class="py-20 md:py-28 bg-gray-50">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Processus</span>
        <h2 class="section-title mb-4">Comment ça marche ?</h2>
        <p class="section-subtitle mx-auto">
          Un processus simple, transparent et performant pour maximiser vos économies.
        </p>
      </div>

      <!-- Steps -->
      <div class="space-y-6 md:space-y-0 md:grid md:grid-cols-5 md:gap-4 lg:gap-6 mb-16">
        <article v-for="(step, index) in steps" :key="index" class="relative">
          <!-- Connector line (desktop) -->
          <div v-if="index < steps.length - 1" class="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary-300 to-primary-100"></div>

          <div class="card text-center relative">
            <!-- Step number -->
            <div class="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center mb-5 shadow-lg">
              <span class="text-white text-xl font-bold font-heading">{{ index + 1 }}</span>
            </div>
            <h3 class="text-lg font-bold font-heading text-gray-900 mb-3">{{ step.title }}</h3>
            <p class="text-gray-600 leading-relaxed text-sm">{{ step.description }}</p>
          </div>
        </article>
      </div>

      <!-- Bottom tagline -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12">
        <div v-for="(tag, index) in taglines" :key="index" class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <span class="font-heading font-semibold text-gray-800">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: 'Transmission de vos factures',
    description: "Vous nous transmettez vos factures et contrats d'énergie des dernières années. Notre audit est 100 % gratuit et sans engagement.",
  },
  {
    title: 'Analyse et détection',
    description: "Nos équipes et notre logiciel spécialisé analysent votre historique afin d'identifier les erreurs de facturation, surfacturations et leviers d'optimisation.",
  },
  {
    title: 'Validation et lancement',
    description: "Nous vous présentons les montants récupérables estimés. Après votre validation, nous engageons les procédures de réclamation auprès des fournisseurs.",
  },
  {
    title: 'Gestion des réclamations',
    description: "Nous prenons en charge l'ensemble des démarches administratives, techniques et juridiques jusqu'à l'obtention des remboursements.",
  },
  {
    title: 'Récupération et optimisation',
    description: "Vous percevez les sommes récupérées et bénéficiez d'une optimisation tarifaire pour réduire durablement vos prochaines factures.",
  },
]

const taglines = [
  'Simple : vous transmettez.',
  'Transparent : vous suivez.',
  'Rentable : vous récupérez.',
]
</script>

<template>
  <section id="services" class="py-20 md:py-28 bg-white">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Nos services</span>
        <h2 class="section-title mb-4">Une expertise complète<br class="hidden md:block" /> à votre service</h2>
        <p class="section-subtitle mx-auto">
          Nous transformons la complexité de vos factures énergétiques en économies concrètes. 
          Notre équipe d'experts passe au crible chaque ligne de vos factures.
        </p>
      </div>

      <!-- Service cards -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <article v-for="(service, index) in services" :key="index" class="card group hover:-translate-y-2">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br mb-6 flex items-center justify-center"
               :class="service.gradient">
            <div class="text-2xl" v-html="service.icon"></div>
          </div>
          <h3 class="text-xl font-bold font-heading text-gray-900 mb-3">{{ service.title }}</h3>
          <p class="text-gray-600 leading-relaxed">{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    icon: '🔍',
    title: "Analyse d'historique",
    description: "Nous examinons jusqu'à 5 ans de factures pour identifier toutes les anomalies et erreurs de facturation de gaz et d'électricité.",
    gradient: 'from-primary-100 to-primary-200',
  },
  {
    icon: '⚠️',
    title: "Détection d'erreurs",
    description: "Tarifs incorrects, puissances surdimensionnées, taxes mal appliquées... Nous traquons chaque centime perdu sur vos factures.",
    gradient: 'from-accent-100 to-accent-200',
  },
  {
    icon: '📊',
    title: 'Optimisation tarifaire',
    description: "Nous identifions le contrat le plus adapté à votre profil de consommation réel pour réduire vos coûts énergétiques futurs.",
    gradient: 'from-primary-100 to-accent-100',
  },
  {
    icon: '💰',
    title: 'Récupération des trop-perçus',
    description: "Nous gérons les démarches de réclamation auprès de vos fournisseurs d'énergie jusqu'à obtention du remboursement intégral.",
    gradient: 'from-green-100 to-emerald-200',
  },
]
</script>

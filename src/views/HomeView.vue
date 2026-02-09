<template>
  <div>
    <HeroSection />
    <TrustBanner />
    <ServicesSection />
    <ResultsSection />
    <RiskFreeSection />
    <WhyErrorsSection />
    <ProcessSection />
    <ClientsSection />
    <ContactSection />
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'
import HeroSection from '../components/HeroSection.vue'
import TrustBanner from '../components/TrustBanner.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ResultsSection from '../components/ResultsSection.vue'
import RiskFreeSection from '../components/RiskFreeSection.vue'
import WhyErrorsSection from '../components/WhyErrorsSection.vue'
import ProcessSection from '../components/ProcessSection.vue'
import ClientsSection from '../components/ClientsSection.vue'
import ContactSection from '../components/ContactSection.vue'

useHead({
  title: 'ENR 2 FRANCE — Audit de factures énergétiques | Économisez jusqu\'à 30%',
  meta: [
    { name: 'description', content: 'ENR 2 FRANCE, bureau d\'études spécialisé en audit énergétique depuis 1997. Nous analysons vos factures d\'électricité et de gaz des 5 dernières années pour identifier les erreurs, récupérer les trop-perçus et optimiser vos contrats. Audit gratuit et sans engagement.' },
    { property: 'og:title', content: 'ENR 2 FRANCE — Expert en audit de factures énergétiques' },
    { property: 'og:description', content: 'Récupérez jusqu\'à 30% sur vos factures d\'énergie. Bureau d\'études spécialisé en audit énergétique depuis 1997. Audit gratuit et rémunération au succès.' },
  ],
})
</script>

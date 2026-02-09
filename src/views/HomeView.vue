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
  title: 'ENR2France — Audit de factures énergétiques | Économisez jusqu\'à 30%',
  meta: [
    { name: 'description', content: 'ENR2France analyse vos factures de gaz et d\'électricité des 5 dernières années pour identifier les erreurs et vous faire économiser jusqu\'à 30%. Audit gratuit et sans engagement.' },
    { property: 'og:title', content: 'ENR2France — Audit de factures énergétiques' },
    { property: 'og:description', content: 'Récupérez jusqu\'à 30% sur vos factures d\'énergie des 5 dernières années. Audit gratuit et sans engagement.' },
  ],
})
</script>

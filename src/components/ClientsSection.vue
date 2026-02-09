<template>
  <section id="clients" class="py-20 md:py-28 bg-white">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Nos clients</span>
        <h2 class="section-title mb-4">Qui accompagnons-nous ?</h2>
        <p class="section-subtitle mx-auto">
          Collectivités et entreprises nous font confiance pour optimiser durablement leurs dépenses énergétiques.
        </p>
      </div>

      <!-- Client types -->
      <div class="grid md:grid-cols-2 gap-8 mb-12">
        <!-- Collectivités -->
        <article class="card group hover:-translate-y-2">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-100 to-accent-200 flex items-center justify-center">
              <span class="text-2xl">🏛️</span>
            </div>
            <div>
              <h3 class="text-xl font-bold font-heading text-gray-900">Collectivités territoriales</h3>
              <p class="text-sm text-gray-500">Maîtrise et récupération des coûts énergétiques publics</p>
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Communes et structures publiques</h4>
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in collectiviteStructures" :key="tag"
                      class="bg-accent-50 text-accent-700 text-xs px-3 py-1 rounded-full font-medium">
                  {{ tag }}
                </span>
              </div>
            </div>
            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Bâtiments et équipements publics</h4>
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in collectiviteEquipements" :key="tag"
                      class="bg-accent-50 text-accent-700 text-xs px-3 py-1 rounded-full font-medium">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </article>

        <!-- Entreprises -->
        <article class="card group hover:-translate-y-2">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
              <span class="text-2xl">🏢</span>
            </div>
            <div>
              <h3 class="text-xl font-bold font-heading text-gray-900">Entreprises et groupes privés</h3>
              <p class="text-sm text-gray-500">De la PME aux grands groupes</p>
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-2">Secteurs d'intervention</h4>
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in entrepriseTags" :key="tag"
                      class="bg-primary-50 text-primary-700 text-xs px-3 py-1 rounded-full font-medium">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- All sectors -->
      <div class="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-100">
        <h3 class="text-center text-lg font-bold font-heading text-gray-800 mb-2">Tous secteurs d'activité</h3>
        <p class="text-center text-gray-500 text-sm mb-8">Notre expertise s'applique à l'ensemble des organisations publiques et privées</p>
        <div class="flex flex-wrap justify-center gap-4 md:gap-5 mb-8">
          <div v-for="(sector, index) in sectors" :key="index"
               class="flex items-center gap-3 bg-white rounded-xl px-5 py-3 border border-gray-200 shadow-sm">
            <span class="text-xl">{{ sector.icon }}</span>
            <span class="text-gray-700 font-medium text-sm">{{ sector.name }}</span>
          </div>
        </div>
        <p class="text-center text-gray-600 font-medium">
          Quel que soit votre secteur, <strong>chaque facture mérite d'être vérifiée</strong>.<br class="hidden sm:block" />
          Nous analysons, optimisons et récupérons les montants qui vous sont dus.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const collectiviteStructures = ['Mairies', 'Communautés de communes', 'Syndicats intercommunaux', 'Métropoles']
const collectiviteEquipements = ['Éclairage public', 'Équipements sportifs', 'Bâtiments administratifs', 'Infrastructures municipales']
const entrepriseTags = ['Bureaux tertiaires', 'Sites industriels', 'Plateformes logistiques', 'Commerces et réseaux d\'enseignes']

const sectors = [
  { icon: '🏭', name: 'Industrie' },
  { icon: '🎓', name: 'Éducation' },
  { icon: '🏥', name: 'Santé' },
  { icon: '🛒', name: 'Commerce' },
  { icon: '💼', name: 'Services' },
  { icon: '📦', name: 'Logistique' },
  { icon: '🏢', name: 'Immobilier tertiaire' },
]
</script>

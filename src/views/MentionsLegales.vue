<template>
  <div class="pt-20 xs:pt-24 sm:pt-28 pb-14 sm:pb-20">
    <div class="section-container">
      <article class="max-w-4xl mx-auto">
        <h1 class="section-title mb-6 sm:mb-10">Mentions légales</h1>

        <section class="mb-6 sm:mb-10">
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">1. Éditeur du site</h2>
          <ul class="space-y-1.5 sm:space-y-2 text-sm sm:text-base text-gray-600">
            <li><strong>Raison sociale :</strong> ENR 2 FRANCE</li>
            <li><strong>Forme juridique :</strong> SARL</li>
            <li><strong>Capital social :</strong> 7 500 €</li>
            <li><strong>Siège social :</strong> 77 bis rue Robespierre, 93100 Montreuil — France</li>
            <li><strong>RCS :</strong> Bobigny 413 736 760</li>
            <li><strong>SIRET :</strong> 413 736 760 00021</li>
            <li><strong>Représentant légal :</strong> Monsieur Alain Jean-Pierre Sayada, Gérant</li>
            <li><strong>Téléphone :</strong> <a href="tel:+33985053900" class="text-primary-600 hover:underline">09 85 05 39 00</a></li>
            <li><strong>Mobile :</strong> <a href="tel:+33699278427" class="text-primary-600 hover:underline">06 99 27 84 27</a></li>
            <li><strong>Email :</strong> <a href="mailto:direction@enr2france.com" class="text-primary-600 hover:underline">direction@enr2france.com</a></li>
          </ul>
        </section>

        <section class="mb-6 sm:mb-10">
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">2. Activité</h2>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-3">
            ENR 2 FRANCE est un bureau d'études spécialisé en audit énergétique, analyse des facturations
            d'électricité et de gaz, optimisation contractuelle et récupération des trop-perçus auprès
            des fournisseurs d'énergie.
          </p>
          <p class="text-gray-600 leading-relaxed mb-3">
            ENR 2 FRANCE est aussi courtier en énergie, travaillant avec l'ensemble des fournisseurs
            français et européens.
          </p>
          <p class="text-gray-600 leading-relaxed">
            La société accompagne entreprises, collectivités et institutions afin d'identifier les anomalies
            de facturation, d'optimiser les contrats énergétiques et de récupérer les sommes indûment facturées.
          </p>
        </section>

        <section class="mb-6 sm:mb-10">
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">3. Hébergeur</h2>
          <ul class="space-y-1 text-sm sm:text-base text-gray-600">
            <li><strong>Nom :</strong> OVHcloud</li>
            <li><strong>Raison sociale :</strong> OVH SAS</li>
            <li><strong>Adresse :</strong> 2 rue Kellermann, 59100 Roubaix, France</li>
            <li><strong>Téléphone :</strong> 1007 (depuis la France)</li>
            <li><strong>Site web :</strong> <a href="https://www.ovhcloud.com" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">www.ovhcloud.com</a></li>
          </ul>
        </section>

        <section class="mb-6 sm:mb-10">
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">4. Responsabilité</h2>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-3">
            Les analyses et recommandations fournies par ENR 2 FRANCE reposent sur les documents transmis
            par le client et sur la réglementation en vigueur.
          </p>
          <p class="text-gray-600 leading-relaxed">
            La société est tenue à une obligation de moyens et met en œuvre toutes les diligences nécessaires
            pour la bonne exécution de sa mission.
          </p>
        </section>

        <section class="mb-6 sm:mb-10">
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">5. Confidentialité — Données</h2>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-3">
            ENR 2 FRANCE s'engage à respecter la stricte confidentialité des informations et documents
            transmis par ses clients. Les données collectées sont utilisées exclusivement dans le cadre
            de l'audit énergétique, de l'analyse et des démarches de récupération des trop-perçus.
          </p>
          <p class="text-gray-600 leading-relaxed">
            Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès,
            de rectification et de suppression des données vous concernant sur simple demande à :
            <a href="mailto:direction@enr2france.com" class="text-primary-600 hover:underline">direction@enr2france.com</a>.
          </p>
        </section>

        <section class="mb-6 sm:mb-10">
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">6. Propriété intellectuelle</h2>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed">
            Tous les supports, méthodes, outils d'analyse et documents produits par ENR 2 FRANCE demeurent
            sa propriété exclusive. Toute reproduction ou diffusion sans autorisation écrite préalable est interdite.
          </p>
        </section>

        <section>
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-3 sm:mb-4">7. Droit applicable</h2>
          <p class="text-sm sm:text-base text-gray-600 leading-relaxed">
            Les présentes mentions légales sont régies par le droit français.
            En cas de litige, compétence est attribuée aux tribunaux du ressort du siège social de la société,
            sauf disposition légale contraire.
          </p>
        </section>
      </article>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'Mentions légales — ENR 2 FRANCE',
  meta: [
    { name: 'description', content: 'Mentions légales du site ENR 2 FRANCE, bureau d\'études spécialisé en audit de factures énergétiques. SARL au capital de 7 500 € — RCS Bobigny 413 736 760.' },
    { name: 'robots', content: 'noindex, follow' },
  ],
})
</script>

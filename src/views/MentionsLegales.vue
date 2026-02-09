<template>
  <div class="pt-28 pb-20">
    <div class="section-container">
      <article class="max-w-4xl mx-auto prose prose-lg prose-gray">
        <h1 class="section-title mb-8">Mentions légales</h1>

        <section class="mb-10">
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">1. Éditeur du site</h2>
          <p>
            Le site <strong>enr2france.fr</strong> est édité par la société <strong>ENR2France</strong>.
          </p>
          <ul class="list-disc list-inside space-y-1 text-gray-600">
            <li><strong>Raison sociale :</strong> ENR2France</li>
            <li><strong>Forme juridique :</strong> [À compléter — ex : SAS, SARL]</li>
            <li><strong>Capital social :</strong> [À compléter]</li>
            <li><strong>Siège social :</strong> [Adresse à compléter]</li>
            <li><strong>SIRET :</strong> [À compléter]</li>
            <li><strong>RCS :</strong> [À compléter]</li>
            <li><strong>Numéro de TVA intracommunautaire :</strong> [À compléter]</li>
            <li><strong>Directeur de la publication :</strong> [Nom à compléter]</li>
            <li><strong>Email :</strong> <a href="mailto:contact@enr2france.fr" class="text-primary-600 hover:underline">contact@enr2france.fr</a></li>
            <li><strong>Téléphone :</strong> [À compléter]</li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">2. Hébergeur</h2>
          <ul class="list-disc list-inside space-y-1 text-gray-600">
            <li><strong>Nom :</strong> [À compléter — ex : OVH, Vercel, Netlify]</li>
            <li><strong>Adresse :</strong> [À compléter]</li>
            <li><strong>Téléphone :</strong> [À compléter]</li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">3. Propriété intellectuelle</h2>
          <p class="text-gray-600 leading-relaxed">
            L'ensemble du contenu de ce site (textes, images, graphismes, logos, icônes, vidéos, sons, logiciels, etc.)
            est la propriété exclusive de ENR2France ou de ses partenaires et est protégé par les lois françaises et
            internationales relatives à la propriété intellectuelle.
          </p>
          <p class="text-gray-600 leading-relaxed mt-3">
            Toute reproduction, représentation, modification, publication, adaptation, totale ou partielle, de l'un
            quelconque de ces éléments, quel que soit le moyen ou le procédé utilisé, est interdite sans l'autorisation
            écrite préalable de ENR2France.
          </p>
        </section>

        <section class="mb-10">
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">4. Limitation de responsabilité</h2>
          <p class="text-gray-600 leading-relaxed">
            ENR2France s'efforce d'assurer au mieux l'exactitude et la mise à jour des informations diffusées sur ce site.
            Toutefois, ENR2France ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à
            disposition sur ce site.
          </p>
          <p class="text-gray-600 leading-relaxed mt-3">
            ENR2France décline toute responsabilité pour toute imprécision, inexactitude ou omission portant sur des
            informations disponibles sur le site, ainsi que pour tout dommage résultant d'une intrusion frauduleuse d'un
            tiers ayant entraîné une modification des informations mises à disposition.
          </p>
        </section>

        <section class="mb-10">
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">5. Liens hypertextes</h2>
          <p class="text-gray-600 leading-relaxed">
            Le site peut contenir des liens vers d'autres sites internet. ENR2France n'exerce aucun contrôle sur ces
            sites et n'assume aucune responsabilité quant à leur contenu. La présence de ces liens ne saurait engager
            la responsabilité de ENR2France.
          </p>
        </section>

        <section class="mb-10">
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">6. Cookies</h2>
          <p class="text-gray-600 leading-relaxed">
            Le site peut utiliser des cookies pour améliorer l'expérience utilisateur. Pour en savoir plus, consultez notre
            <router-link to="/politique-de-confidentialite" class="text-primary-600 hover:underline">politique de confidentialité</router-link>.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold font-heading text-gray-900 mb-4">7. Droit applicable</h2>
          <p class="text-gray-600 leading-relaxed">
            Les présentes mentions légales sont régies par le droit français. En cas de litige, les tribunaux français
            seront seuls compétents.
          </p>
        </section>
      </article>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'Mentions légales — ENR2France',
  meta: [
    { name: 'description', content: 'Mentions légales du site ENR2France, expert en audit de factures énergétiques.' },
    { name: 'robots', content: 'noindex, follow' },
  ],
})
</script>

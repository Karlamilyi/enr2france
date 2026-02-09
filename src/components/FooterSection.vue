<template>
  <footer class="bg-dark-900 text-gray-400 pt-16 pb-8">
    <div class="section-container">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <!-- Brand -->
        <div class="lg:col-span-1">
          <router-link to="/" class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center">
              <span class="text-white font-bold text-sm">E2F</span>
            </div>
            <span class="text-xl font-heading font-bold text-white">
              ENR<span class="text-primary-400">2</span>France
            </span>
          </router-link>
          <p class="text-sm leading-relaxed">
            ENR2France — Expert en audit de factures énergétiques pour les collectivités et les entreprises.
            Récupérez vos trop-perçus et optimisez vos contrats d'énergie.
          </p>
        </div>

        <!-- Services -->
        <div>
          <h4 class="text-white font-heading font-semibold mb-4">Services</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Audit énergétique</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Récupération trop-perçus</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Optimisation contrats</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Détection d'erreurs</a></li>
          </ul>
        </div>

        <!-- Liens utiles -->
        <div>
          <h4 class="text-white font-heading font-semibold mb-4">Navigation</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Nos services</a></li>
            <li><a href="/#resultats" class="hover:text-primary-400 transition-colors">Résultats</a></li>
            <li><a href="/#processus" class="hover:text-primary-400 transition-colors">Comment ça marche</a></li>
            <li><a href="/#clients" class="hover:text-primary-400 transition-colors">Nos clients</a></li>
            <li><a href="/#contact" class="hover:text-primary-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-white font-heading font-semibold mb-4">Contact</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <a href="mailto:contact@enr2france.fr" class="hover:text-primary-400 transition-colors">
                contact@enr2france.fr
              </a>
            </li>
            <li>
              <a href="tel:+33100000000" class="hover:text-primary-400 transition-colors">
                01 00 00 00 00
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-sm">&copy; {{ currentYear }} ENR2France. Tous droits réservés.</p>
        <div class="flex items-center gap-6 text-sm">
          <router-link to="/mentions-legales" class="hover:text-primary-400 transition-colors">
            Mentions légales
          </router-link>
          <router-link to="/politique-de-confidentialite" class="hover:text-primary-400 transition-colors">
            Politique de confidentialité
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

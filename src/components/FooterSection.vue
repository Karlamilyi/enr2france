<template>
  <footer class="bg-dark-900 text-gray-400 pt-10 sm:pt-12 md:pt-16 pb-6 sm:pb-8">
    <div class="section-container">
      <div class="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-12">
        <!-- Brand -->
        <div class="xs:col-span-2 md:col-span-1 lg:col-span-1">
          <router-link to="/" class="inline-block mb-3 sm:mb-4">
            <img
              src="/logo-enr2france.png"
              alt="ENR 2 FRANCE"
              class="h-10 sm:h-12 md:h-14 w-auto brightness-0 invert"
            />
          </router-link>
          <p class="text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
            Bureau d'études spécialisé en audit énergétique et détection des surfacturations
            des fournisseurs d'énergie. Expert depuis 1997.
          </p>
          <p class="text-xs text-gray-500">
            77 bis rue Robespierre<br />
            93100 Montreuil — France
          </p>
        </div>

        <!-- Services -->
        <div>
          <h4 class="text-white font-heading font-semibold mb-4">Services</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Audit énergétique</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Détection d'anomalies</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Récupération trop-perçus</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Optimisation contrats</a></li>
            <li><a href="/#services" class="hover:text-primary-400 transition-colors">Courtage en énergie</a></li>
          </ul>
        </div>

        <!-- Navigation -->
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
          <ul class="space-y-3 text-sm">
            <li>
              <a href="mailto:direction@enr2france.com" class="hover:text-primary-400 transition-colors flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                direction@enr2france.com
              </a>
            </li>
            <li>
              <a href="tel:+33985053900" class="hover:text-primary-400 transition-colors flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                09 85 05 39 00
              </a>
            </li>
            <li>
              <a href="tel:+33699278427" class="hover:text-primary-400 transition-colors flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                06 99 27 84 27
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="border-t border-gray-800 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <p class="text-xs sm:text-sm text-center sm:text-left">&copy; {{ currentYear }} ENR 2 FRANCE — SARL au capital de 7 500 € — RCS Bobigny 413 736 760</p>
        <div class="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm">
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

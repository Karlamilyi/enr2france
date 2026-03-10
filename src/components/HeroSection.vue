<template>
  <section id="hero" class="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
    <!-- Background gradient -->
    <div class="absolute inset-0 bg-gradient-to-br from-dark-900 via-primary-950 to-dark-800"></div>
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-primary-500 rounded-full filter blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-accent-500 rounded-full filter blur-3xl animate-pulse" style="animation-delay: 1s;"></div>
    </div>

    <div class="section-container relative z-10 py-24 xs:py-28 sm:py-32 md:py-36 lg:py-40">
      <div class="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
        <!-- Left content -->
        <div class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-3 py-1.5 xs:px-4 xs:py-2 mb-6 sm:mb-8">
            <span class="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            <span class="text-primary-300 text-xs xs:text-sm font-medium">Expert en audit énergétique depuis 1997</span>
          </div>

          <h1 class="text-3xl xs:text-4xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-5xl font-bold font-heading text-white mb-4 sm:mb-6">
            <span class="block leading-tight">Vous avez trop payé votre énergie.</span>
            <span class="block mt-2 sm:mt-3 leading-snug text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              ENR 2 FRANCE récupère le trop-perçu chez les fournisseurs.
            </span>
          </h1>

          <p class="text-base sm:text-lg md:text-xl text-gray-300 mb-3 sm:mb-4 max-w-xl mx-auto lg:mx-0">
            Nous analysons l'historique complet de vos factures d'<strong class="text-white">électricité</strong> et de <strong class="text-white">gaz</strong>
            afin d'identifier les anomalies de facturation, détecter les surfacturations et <strong class="text-white">récupérer les montants indûment payés</strong>.
          </p>

          <p class="text-sm sm:text-base text-gray-400 mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0">
            Grâce à notre expertise technique, réglementaire et juridique, nous transformons la complexité de vos contrats énergétiques en <strong class="text-gray-200">économies concrètes et immédiates</strong> pour votre entreprise ou votre collectivité.
          </p>

          <div class="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
            <a href="#contact" class="btn-primary text-base sm:text-lg">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Audit gratuit
            </a>
            <a href="#services" class="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/20 text-base sm:text-lg">
              En savoir plus
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
            </a>
          </div>
        </div>

        <!-- Right stats -->
        <div class="grid grid-cols-2 gap-3 xs:gap-4 md:gap-6" aria-label="Chiffres clés">
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm !p-4 xs:!p-5 sm:!p-6">
            <div class="text-2xl xs:text-3xl md:text-4xl font-bold text-primary-400 font-heading">30%</div>
            <div class="text-xs xs:text-sm text-gray-400 mt-1">De trop-perçus récupérables</div>
          </div>
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm !p-4 xs:!p-5 sm:!p-6">
            <div class="text-2xl xs:text-3xl md:text-4xl font-bold text-accent-400 font-heading">92%</div>
            <div class="text-xs xs:text-sm text-gray-400 mt-1">De nos clients récupèrent de l'argent</div>
          </div>
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm !p-4 xs:!p-5 sm:!p-6">
            <div class="text-2xl xs:text-3xl md:text-4xl font-bold text-primary-400 font-heading">5 ans</div>
            <div class="text-xs xs:text-sm text-gray-400 mt-1">Prescription légale analysée</div>
          </div>
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm !p-4 xs:!p-5 sm:!p-6">
            <div class="text-2xl xs:text-3xl md:text-4xl font-bold text-accent-400 font-heading">0€</div>
            <div class="text-xs xs:text-sm text-gray-400 mt-1">Si aucun remboursement obtenu</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
      </svg>
    </div>
  </section>
</template>

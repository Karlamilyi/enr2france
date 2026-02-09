<template>
  <section id="hero" class="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
    <!-- Background gradient -->
    <div class="absolute inset-0 bg-gradient-to-br from-dark-900 via-primary-950 to-dark-800"></div>
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl animate-pulse" style="animation-delay: 1s;"></div>
    </div>

    <div class="section-container relative z-10 py-32 md:py-40">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left content -->
        <div class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-8">
            <span class="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            <span class="text-primary-300 text-sm font-medium">Expert en audit énergétique</span>
          </div>

          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white leading-tight mb-6">
            Optimisez vos
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              dépenses énergétiques
            </span>
          </h1>

          <p class="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0">
            Nous analysons vos factures de gaz et d'électricité des <strong class="text-white">5 dernières années</strong>
            pour identifier les erreurs et vous faire <strong class="text-white">économiser jusqu'à 30&nbsp;%</strong>.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contact" class="btn-primary text-lg">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Audit gratuit
            </a>
            <a href="#services" class="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/20 text-lg">
              En savoir plus
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
            </a>
          </div>
        </div>

        <!-- Right stats -->
        <div class="grid grid-cols-2 gap-4 md:gap-6" aria-label="Chiffres clés">
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm">
            <div class="text-3xl md:text-4xl font-bold text-primary-400 font-heading">30%</div>
            <div class="text-sm text-gray-400 mt-1">D'économies potentielles</div>
          </div>
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm">
            <div class="text-3xl md:text-4xl font-bold text-accent-400 font-heading">87%</div>
            <div class="text-sm text-gray-400 mt-1">Audits révèlent des erreurs</div>
          </div>
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm">
            <div class="text-3xl md:text-4xl font-bold text-primary-400 font-heading">5 ans</div>
            <div class="text-sm text-gray-400 mt-1">D'historique analysé</div>
          </div>
          <div class="card !bg-white/5 !border-white/10 text-center backdrop-blur-sm">
            <div class="text-3xl md:text-4xl font-bold text-accent-400 font-heading">0€</div>
            <div class="text-sm text-gray-400 mt-1">Si pas de remboursement</div>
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

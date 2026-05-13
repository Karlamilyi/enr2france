<template>
  <header
    class="fixed left-0 right-0 z-50 transition-all duration-300"
    :style="{ top: bannerHeight + 'px' }"
    :class="scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'"
  >
    <nav class="section-container flex items-center justify-between h-16 sm:h-18 md:h-20" aria-label="Navigation principale">
      <router-link to="/" class="flex items-center gap-2 group" aria-label="ENR 2 FRANCE - Accueil">
        <img
          src="/logo-enr2france.png"
          alt="ENR 2 FRANCE"
          class="h-9 xs:h-10 sm:h-11 md:h-12 w-auto transition-all duration-300"
          :class="scrolled ? '' : 'brightness-0 invert'"
        />
      </router-link>

      <!-- Desktop Nav -->
      <ul class="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="text-sm font-medium transition-colors duration-200 hover:text-primary-500"
            :class="scrolled ? 'text-gray-700' : 'text-white/90'"
          >
            {{ link.label }}
          </a>
        </li>
        <li>
          <a href="/#contact" class="btn-primary !text-sm !py-2.5 !px-5 xl:!px-6">
            Audit gratuit
          </a>
        </li>
      </ul>

      <!-- Mobile burger -->
      <button
        class="lg:hidden p-2 rounded-lg"
        :class="scrolled ? 'text-gray-700' : 'text-white'"
        @click="mobileOpen = !mobileOpen"
        :aria-expanded="mobileOpen"
        aria-label="Menu de navigation"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileOpen" class="lg:hidden bg-white shadow-xl rounded-b-2xl mx-2 xs:mx-3 sm:mx-4 p-4 xs:p-5 sm:p-6">
        <ul class="flex flex-col gap-4">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="block text-gray-700 font-medium hover:text-primary-600 transition-colors"
              @click="mobileOpen = false"
            >
              {{ link.label }}
            </a>
          </li>
          <li>
            <a href="/#contact" class="btn-primary w-full text-center text-sm !py-3" @click="mobileOpen = false">
              Audit gratuit
            </a>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<script setup>
const { bannerHeight = 0 } = defineProps({ bannerHeight: { type: Number, default: 0 } })
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrollY = ref(0)
const mobileOpen = ref(false)

const isHome = computed(() => route.path === '/')
const scrolled = computed(() => !isHome.value || scrollY.value > 50)

const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Résultats', href: '/#resultats' },
  { label: 'Comment ça marche', href: '/#processus' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Contact', href: '/#contact' },
]

function handleScroll() {
  scrollY.value = window.scrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

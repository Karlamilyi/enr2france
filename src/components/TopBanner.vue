<template>
  <div class="top-banner" role="region" aria-label="Information importante - prescription légale">
    <div class="marquee" @mouseenter="pause = true" @mouseleave="pause = false" :aria-hidden="false">
      <p class="marquee-text">Prescription légale de 5 ans — Conformément à l'article 2224 du Code civil et à la jurisprudence en vigueur, les entreprises et collectivités peuvent obtenir la restitution des trop-perçus facturés par les fournisseurs d'énergie sur une période pouvant aller jusqu'à 5 ans.</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const pause = ref(false)
</script>

<style scoped>
.top-banner{
  position:fixed;
  top:0;
  left:0;
  right:0;
  height:44px;
  background:linear-gradient(90deg,#fde68a,#fef3c7);
  display:flex;
  align-items:center;
  z-index:70;
  border-bottom:1px solid rgba(0,0,0,0.06);
}
.marquee{
  width:100%;
  overflow:hidden;
}
.marquee-text{
  display:inline-block;
  white-space:nowrap;
  padding-left:100%;
  /* durée rallongée pour un défilement plus lent */
  animation:marquee 45s linear infinite;
  font-weight:600;
  color:#1f2937;
}
.marquee:hover .marquee-text{ animation-play-state:paused; }
@keyframes marquee{
  0%{ transform:translateX(0%); }
  100%{ transform:translateX(-100%); }
}
</style>

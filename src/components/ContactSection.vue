<template>
  <section id="contact" class="py-14 sm:py-20 md:py-28 bg-gradient-to-br from-gray-50 to-primary-50">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center mb-10 sm:mb-16">
        <span class="inline-block text-primary-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Contact</span>
        <h2 class="section-title mb-3 sm:mb-4">Prêt à récupérer vos trop-perçus ?</h2>
        <p class="section-subtitle mx-auto">
          Demandez votre audit gratuit et sans engagement. Nos experts et nos avocats analysent vos factures
          d'électricité et de gaz, identifient les anomalies de facturation et vous présentent clairement
          le potentiel de remboursements et d'optimisation tarifaire.
        </p>
      </div>

      <div class="grid lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10">
        <!-- Form -->
        <div class="lg:col-span-3">
          <form @submit.prevent="handleSubmit" class="card !p-5 xs:!p-6 sm:!p-8 md:!p-10">
            <h3 class="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-1 sm:mb-2">Demandez votre audit gratuit</h3>
            <p class="text-gray-500 text-xs sm:text-sm mb-5 sm:mb-8">
              Un simple envoi de vos factures peut révéler des milliers d'euros récupérables.
              Confiez-nous votre audit et découvrez ce que vos fournisseurs vous doivent réellement.
            </p>

            <div class="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
              <div>
                <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Nom complet <span class="text-red-500">*</span></label>
                <input
                  id="fullName"
                  v-model="form.fullName"
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                />
              </div>
              <div>
                <label for="organization" class="block text-sm font-medium text-gray-700 mb-2">Organisation <span class="text-red-500">*</span></label>
                <input
                  id="organization"
                  v-model="form.organization"
                  type="text"
                  required
                  placeholder="Nom de votre structure"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email professionnel <span class="text-red-500">*</span></label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="jean@entreprise.fr"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                />
              </div>
              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  placeholder="06 12 34 56 78"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div class="mb-4 sm:mb-6">
              <label for="message" class="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Votre message <span class="text-red-500">*</span></label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="3"
                placeholder="Décrivez-nous vos besoins : type de structure, nombre de sites, fournisseur actuel..."
                class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-y"
              ></textarea>
            </div>

            <div class="mb-4 sm:mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                Documents à joindre <span class="text-gray-400 font-normal">(optionnel)</span>
              </label>
              <p class="text-xs text-gray-500 mb-3">
                PDF, JPG ou PNG — {{ MAX_FILES_PER_CATEGORY }} fichiers max par catégorie, {{ formattedMaxSize }} au total.
              </p>
              <div class="grid grid-cols-2 gap-2 sm:gap-3">
                <div v-for="cat in documentCategories" :key="cat.key">
                  <button
                    type="button"
                    @click="triggerFileInput(cat.key)"
                    class="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-primary-500 hover:bg-primary-50/50 text-xs sm:text-sm font-medium text-gray-700 transition-all"
                  >
                    <svg class="w-4 h-4 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.485 8.486L20.5 13" /></svg>
                    <span class="truncate">{{ cat.label }}</span>
                    <span
                      v-if="files[cat.key].length"
                      class="ml-auto inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-600 text-white text-[10px] font-bold flex-shrink-0"
                    >{{ files[cat.key].length }}</span>
                  </button>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    class="hidden"
                    :ref="el => setFileInputRef(cat.key, el)"
                    @change="onFilesSelected(cat.key, $event)"
                  />
                  <ul v-if="files[cat.key].length" class="mt-1.5 space-y-1">
                    <li
                      v-for="(f, idx) in files[cat.key]"
                      :key="idx"
                      class="flex items-center justify-between gap-2 text-[11px] text-gray-500 bg-gray-50 rounded-lg px-2 py-1"
                    >
                      <span class="truncate">{{ f.name }}</span>
                      <button type="button" @click="removeFile(cat.key, idx)" class="text-gray-400 hover:text-red-500 flex-shrink-0">✕</button>
                    </li>
                  </ul>
                </div>
              </div>
              <p v-if="fileError" class="mt-2 text-xs text-red-600 font-medium">{{ fileError }}</p>
              <p v-else-if="totalSize > 0" class="mt-2 text-xs text-gray-400">{{ formattedTotalSize }} / {{ formattedMaxSize }} utilisés</p>
            </div>

            <div class="mb-5 sm:mb-8">
              <label class="flex items-start gap-2 sm:gap-3 cursor-pointer">
                <input v-model="form.consent" type="checkbox" required class="mt-1 w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500" />
                <span class="text-xs sm:text-sm text-gray-600">
                  En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe. Vos données sont traitées conformément à notre
                  <router-link to="/politique-de-confidentialite" class="text-primary-600 hover:underline">politique de confidentialité</router-link>.
                </span>
              </label>
            </div>

            <button type="submit" class="btn-primary w-full text-base sm:text-lg" :disabled="submitted || sending || !!fileError">
              <template v-if="sending">
                <svg class="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/></svg>
                Envoi en cours…
              </template>
              <template v-else-if="submitted">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Demande envoyée !
              </template>
              <template v-else>
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                Demander mon audit gratuit
              </template>
            </button>

            <!-- Error message -->
            <p v-if="error" class="mt-4 text-sm text-red-600 text-center font-medium">
              ⚠️ Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement par email.
            </p>
          </form>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Info box -->
          <div class="card !bg-white">
            <h3 class="text-lg font-bold font-heading text-gray-900 mb-4 flex items-center gap-2">
              <span>📄</span> Documents utiles
            </h3>
            <p class="text-gray-600 text-sm leading-relaxed">
              Vos factures d'énergie (gaz et/ou électricité) et contrats fournisseurs des dernières années nous seront utiles.
              Vous pouvez les joindre directement au formulaire ci-contre, ou nous les transmettre après notre premier échange si vos fichiers sont trop volumineux.
            </p>
          </div>

          <!-- Contact direct -->
          <div class="card !bg-white">
            <h3 class="text-lg font-bold font-heading text-gray-900 mb-4">Contactez-nous directement</h3>
            <div class="space-y-4">
              <a href="mailto:direction@enr2france.com" class="flex items-center gap-3 text-gray-600 hover:text-primary-600 transition-colors">
                <div class="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <span class="text-sm font-medium">direction@enr2france.com</span>
              </a>
              <a href="tel:+33985053900" class="flex items-center gap-3 text-gray-600 hover:text-primary-600 transition-colors">
                <div class="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <span class="text-sm font-medium">09 87 48 11 35</span>
              </a>
            </div>
          </div>

          <!-- Why choose us -->
          <div class="card !bg-gradient-to-br !from-primary-600 !to-accent-700 !border-0 text-white">
            <h3 class="text-lg font-bold font-heading mb-4">Pourquoi choisir ENR&nbsp;2&nbsp;FRANCE ?</h3>
            <ul class="space-y-3">
              <li v-for="(reason, index) in reasons" :key="index" class="flex items-center gap-3">
                <svg class="w-5 h-5 text-primary-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span class="text-sm text-white/90">{{ reason }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const submitted = ref(false)
const sending = ref(false)
const error = ref(false)

const form = reactive({
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  message: '',
  consent: false,
})

// Nombre max de fichiers par catégorie -> détermine le nombre de slots
// "Attachment" à créer dans le template EmailJS (voir docs/emailjs-template-setup.md).
const MAX_FILES_PER_CATEGORY = 2

// Taille totale (texte + pièces jointes encodées en base64) autorisée par EmailJS.
// Plan gratuit = 500 Ko. Passez à 2 Mo (Personal) ou 30 Mo (Business) si vous upgradez :
// https://www.emailjs.com/pricing/
const MAX_TOTAL_SIZE = 500 * 1024

const documentCategories = [
  { key: 'electricite', label: 'Factures électricité' },
  { key: 'gaz', label: 'Factures gaz' },
  { key: 'contrats', label: "Contrats fournisseur" },
  { key: 'autres', label: 'Autres documents' },
]

const files = reactive({
  electricite: [],
  gaz: [],
  contrats: [],
  autres: [],
})

const fileError = ref('')
const fileInputRefs = {}

function setFileInputRef(key, el) {
  if (el) fileInputRefs[key] = el
}

function triggerFileInput(key) {
  fileInputRefs[key]?.click()
}

function formatSize(bytes) {
  return bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} Ko` : `${(bytes / 1024 / 1024).toFixed(1)} Mo`
}

const totalSize = computed(() =>
  Object.values(files).reduce((sum, list) => sum + list.reduce((s, f) => s + f.size, 0), 0),
)
const formattedMaxSize = computed(() => formatSize(MAX_TOTAL_SIZE))
const formattedTotalSize = computed(() => formatSize(totalSize.value))

function onFilesSelected(key, event) {
  fileError.value = ''
  const selected = Array.from(event.target.files || [])
  event.target.value = '' // permet de resélectionner le même fichier après une suppression

  const label = documentCategories.find((c) => c.key === key).label
  const available = MAX_FILES_PER_CATEGORY - files[key].length
  if (available <= 0) {
    fileError.value = `Maximum ${MAX_FILES_PER_CATEGORY} fichiers pour "${label}".`
    return
  }

  const toAdd = selected.slice(0, available)
  const prospectiveSize = totalSize.value + toAdd.reduce((s, f) => s + f.size, 0)
  if (prospectiveSize > MAX_TOTAL_SIZE) {
    fileError.value = `La taille totale des documents dépasse la limite autorisée (${formattedMaxSize.value}).`
    return
  }

  files[key].push(...toAdd)
}

function removeFile(key, index) {
  files[key].splice(index, 1)
  fileError.value = ''
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// Construit les paramètres attachment_<categorie>_<slot> / attachment_<categorie>_<slot>_filename
// attendus par le template EmailJS, plus un résumé texte lisible dans le corps de l'email.
async function buildAttachmentParams() {
  const params = {}
  const summaryLines = []

  for (const cat of documentCategories) {
    const list = files[cat.key]
    summaryLines.push(`${cat.label} : ${list.length ? list.map((f) => f.name).join(', ') : 'aucun fichier'}`)

    for (let i = 0; i < MAX_FILES_PER_CATEGORY; i++) {
      const slot = `attachment_${cat.key}_${i + 1}`
      const file = list[i]
      params[slot] = file ? await fileToDataUrl(file) : ''
      params[`${slot}_filename`] = file ? file.name : ''
    }
  }

  params.documents_summary = summaryLines.join('\n')
  return params
}

const reasons = [
  'Audit 100 % gratuit',
  'Sans engagement',
  'Rémunération uniquement au succès',
  "Jusqu'à 5 ans de surfacturations récupérables",
  'Expert en audit énergétique depuis 1997',
  'Logiciel de détection unique en France',
]

async function handleSubmit() {
  if (sending.value || fileError.value) return
  sending.value = true
  error.value = false

  try {
    const attachmentParams = await buildAttachmentParams()
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: form.fullName,
        organization: form.organization,
        reply_to: form.email,
        phone: form.phone || 'Non renseigné',
        message: form.message,
        ...attachmentParams,
      },
      EMAILJS_PUBLIC_KEY,
    )
    submitted.value = true
    Object.assign(form, { fullName: '', organization: '', email: '', phone: '', message: '', consent: false })
    Object.keys(files).forEach((key) => { files[key] = [] })
    setTimeout(() => { submitted.value = false }, 6000)
  } catch (err) {
    console.error('EmailJS error:', err)
    error.value = true
    setTimeout(() => { error.value = false }, 5000)
  } finally {
    sending.value = false
  }
}
</script>

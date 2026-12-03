<template>
  <section
    v-if="partnersList.length > 0"
   class="w-full bg-[#F0F5FF] text-[#111218] py-12 md:py-24 overflow-hidden">
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] xl:px-[64px] w-full">
      <div
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
        class="mb-8 md:mb-12"
      >
        <h2 class="text-[28px] sm:text-[36px] md:text-[44px] xl:text-[48px] font-bold text-[#1763F5] leading-[1.25] mb-3 md:mb-4 break-keep">
          {{ title }}
        </h2>

        <div
          v-if="description"
          class="max-w-[50%] text-[14px] sm:text-[16px] md:text-[18px] text-[#627293] leading-[1.5]"
          v-html="formatDescription(description)"
        />
      </div>
      <div v-if="loading">
        <div class="block md:hidden animate-pulse border-t border-[#DDE5F3]">
          <div class="grid grid-cols-3 divide-x divide-[#E5ECF7] border-b border-[#DDE5F3] py-5">
            <div v-for="n in 3" :key="'sk-m-' + n" class="h-10 mx-3 bg-[#E2E8F0] rounded"></div>
          </div>
        </div>

        <div class="hidden md:block animate-pulse border-t border-[#DDE5F3]">
          <div class="grid grid-cols-5 divide-x divide-[#E5ECF7] border-b border-[#DDE5F3] py-6">
            <div v-for="n in 5" :key="'sk-pc-' + n" class="h-12 mx-4 bg-[#E2E8F0] rounded"></div>
          </div>
        </div>
      </div>

      <template v-else-if="partnersList.length > 0">
        <div
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 650, ease: 'easeOut' } }"
          class="block md:hidden"
        >
          <div class="grid grid-cols-3">
            <div
              v-for="(partner, index) in partnersList"
              :key="'m-' + (partner.id || index)"
              @click="setActiveIndex(index)"
              class="partner-cell h-[53px] group relative flex items-center justify-center cursor-pointer transition-colors duration-300 border-b border-[#A9B3C6]"
            >
              <img
                v-if="partner.logoUrl"
                :src="partner.logoUrl"
                :alt="partner.title || `Partner ${index + 1}`"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-contain object-center transition-all duration-300 ease-in-out"
                :class="activeIndex === index
                  ? 'scale-105 grayscale-0'
                  : 'grayscale-[25%]'"
              />
            </div>
          </div>
        </div>

        <div
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 650, ease: 'easeOut' } }"
          class="hidden md:block"
        >
          <div class="grid grid-cols-5">
            <div
              v-for="(partner, index) in partnersList"
              :key="'pc-' + (partner.id || index)"
              @mouseenter="setActiveIndex(index)"
              class="partner-cell group relative h-[96px] xl:h-[120px] flex items-center justify-center border-b border-[#A9B3C6] transition-all duration-300"
            >
              <img
                v-if="partner.logoUrl"
                :src="partner.logoUrl"
                :alt="partner.title || `Partner ${index + 1}`"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-contain object-center transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
                :class="activeIndex === index
                  ? 'scale-105 grayscale-0 opacity-100'
                  : 'grayscale-[30%]'"
              />
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: 'Growing Together'
  },
  partnersList: {
    type: Array,
    default: () => []
  },
  description: {
    type: String,
    default: ''
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const activeIndex = ref(0)
let timer = null

const startWave = () => {
  if (timer) clearInterval(timer)
  if (!Array.isArray(props.partnersList) || props.partnersList.length === 0) return

  activeIndex.value = 0
  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % props.partnersList.length
  }, 400)
}

const setActiveIndex = (index) => {
  if (index >= 0 && index < props.partnersList.length) {
    activeIndex.value = index
  }
}

const formatDescription = (val = '') => {
  return String(val)
    .replace(/(\r\n|\r|\n)/g, '<br>')
    .trim()
}

watch(
  () => props.partnersList,
  (newVal) => {
    if (Array.isArray(newVal) && newVal.length > 0) {
      startWave()
    } else if (timer) {
      clearInterval(timer)
      timer = null
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.scale-115 {
  transform: scale(1.15);
}

.scale-120 {
  transform: scale(1.2);
}

.group:hover .group-hover\:scale-120 {
  transform: scale(1.2);
}
</style>
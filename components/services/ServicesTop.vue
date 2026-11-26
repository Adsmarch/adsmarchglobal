<template>
  <section class="w-full bg-[#FAFCFE] text-[#111218] py-12 md:py-24 overflow-hidden">
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <div v-if="loading" class="animate-pulse">
        <div class="h-9 md:h-12 w-72 md:w-[460px] bg-[#E2E8F0] rounded-md mb-6 md:mb-8"></div>
        <div class="w-full h-[220px] sm:h-[300px] md:h-[420px] xl:h-[460px] bg-[#E2E8F0] rounded-[16px] md:rounded-[20px] mb-6 md:mb-8"></div>
        <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8">
          <div class="space-y-2 md:w-5/12">
            <div class="h-6 bg-[#E2E8F0] rounded w-full"></div>
            <div class="h-6 bg-[#E2E8F0] rounded w-4/5"></div>
          </div>
          <div class="space-y-2 md:w-6/12">
            <div class="h-4 bg-[#E2E8F0] rounded w-full"></div>
            <div class="h-4 bg-[#E2E8F0] rounded w-11/12"></div>
            <div class="h-4 bg-[#E2E8F0] rounded w-3/4"></div>
          </div>
        </div>
      </div>

      <template v-else-if="data && (renderedTitleHtml || bannerUrl || bannerMobileUrl || data.title_2 || data.description)">
        <h1
          v-if="renderedTitleHtml"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
          class="services-top-title text-[28px] sm:text-[36px] md:text-[44px] xl:text-[48px] font-bold leading-[1.25] text-[#111218] mb-8 md:mb-12 break-keep"
          v-html="renderedTitleHtml"
        />

        <div
          v-if="bannerUrl || bannerMobileUrl"
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 650, delay: 120, ease: 'easeOut' } }"
          class="w-full overflow-hidden rounded-[12px] md:rounded-[20px] bg-[#F0F5FF] mb-8 md:mb-12"
        >
          <img
            v-if="bannerUrl"
            :src="bannerUrl"
            :alt="plainTitle"
            class="hidden md:block w-full h-[360px] lg:h-[380px] xl:h-[400px] object-cover object-center select-none"
          />
          <img
            v-if="bannerMobileUrl"
            :src="bannerMobileUrl"
            :alt="plainTitle"
            class="block md:hidden w-full h-[264px] object-cover object-center select-none"
          />
        </div>

        <div
          v-if="data.title_2 || data.description"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 650, delay: 200, ease: 'easeOut' } }"
          class="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-8 xl:gap-16"
        >
          <div
            v-if="data.title_2"
            class="w-full md:w-[44%] text-[20px] sm:text-[22px] md:text-[24px] xl:text-[28px] font-bold leading-[1.25] text-[#1763F5] break-keep"
            v-html="formatLineBreaks(data.title_2)"
          />

          <div
            v-if="data.description"
            class="w-full md:w-[50%] text-[14px] sm:text-[15px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#627293] break-keep"
            v-html="formatLineBreaks(data.description)"
          />
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  },
  bannerUrl: {
    type: String,
    default: ''
  },
  bannerMobileUrl: {
    type: String,
    default: ''
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const renderedTitleHtml = computed(() => {
  const raw = String(props.data?.title || '').trim()
  if (!raw) return ''
  return raw.replace(/(\r\n|\r|\n)/g, '<br>')
})

const plainTitle = computed(() => {
  return renderedTitleHtml.value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
})

const formatLineBreaks = (val = '') => {
  return String(val)
    .replace(/(\r\n|\r|\n)/g, '<br>')
    .trim()
}
</script>

<style scoped>
.services-top-title :deep(span:not([class])) {
  color: #1763F5;
}
</style>
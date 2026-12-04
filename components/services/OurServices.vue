<template>
  <section
    v-if="servicesList.length > 0"
   class="w-full bg-[#F0F5FF] text-[#111218] py-12 md:py-24 overflow-hidden">
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] xl:px-[64px] w-full">
      <div
        class="text-center mb-8 md:mb-12"
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
      >
        <h2 class="text-[28px] sm:text-[36px] md:text-[44px] xl:text-[48px] font-bold tracking-[-0.02em] text-[#111218] leading-[1.2]">
          {{ title || 'Our Services' }}
        </h2>
      </div>

      <div v-if="loading">
        <div class="block md:hidden">
          <div class="bg-white rounded-[16px] p-6 shadow-[0_4px_20px_rgba(17,24,39,0.04)] animate-pulse min-h-[280px]">
            <div class="flex items-center justify-between mb-6">
              <div class="h-7 w-10 bg-[#E2E8F0] rounded"></div>
              <div class="h-3 w-3 bg-[#E2E8F0] rounded-[2px]"></div>
            </div>
            <div class="h-6 w-3/4 bg-[#E2E8F0] rounded mb-4"></div>
            <div class="space-y-2.5">
              <div class="h-4 w-full bg-[#E2E8F0]/70 rounded"></div>
              <div class="h-4 w-11/12 bg-[#E2E8F0]/70 rounded"></div>
              <div class="h-4 w-4/5 bg-[#E2E8F0]/70 rounded"></div>
            </div>
          </div>
        </div>

        <div class="hidden md:grid md:grid-cols-6 gap-5 animate-pulse">
          <div
            v-for="n in 5"
            :key="'sk-srv-' + n"
            class="bg-white rounded-[20px] p-5 border border-[#E9EBF1] min-h-[320px]"
            :class="n <= 2 ? 'md:col-span-3' : 'md:col-span-2'"
          >
            <div class="flex items-center justify-between mb-5">
              <div class="h-8 w-12 bg-[#E2E8F0] rounded"></div>
              <div class="h-3.5 w-3.5 bg-[#E2E8F0] rounded-[2px]"></div>
            </div>
            <div class="h-6 w-2/3 bg-[#E2E8F0] rounded mb-4"></div>
            <div class="space-y-2.5">
              <div class="h-4 w-full bg-[#E2E8F0]/70 rounded"></div>
              <div class="h-4 w-10/12 bg-[#E2E8F0]/70 rounded"></div>
              <div class="h-4 w-9/12 bg-[#E2E8F0]/70 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      <template v-else-if="servicesList.length > 0 || description">
        <div v-if="servicesList.length > 0" class="block md:hidden w-full">
          <Swiper
            :modules="[SwiperPagination, SwiperAutoplay]"
            :slides-per-view="1.15"
            :space-between="14"
            :loop="servicesList.length > 1"
            :autoplay="{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }"
            :pagination="{
              el: paginationSelector,
              clickable: true
            }"
            @swiper="onSwiper"
            class="w-full !overflow-visible"
          >
            <SwiperSlide
              v-for="(item, index) in servicesList"
              :key="'m-' + (item.id || index)"
              class="h-auto box-border shrink-0"
            >
              <div class="service-card h-full bg-white rounded-[12px] p-4 pb-5  border border-[#E9EBF1] flex flex-col justify-between transition-all duration-300">
                <div>
                  <div class="flex items-start justify-between mb-16">
                    <span class="text-[32px] font-bold text-[#9BC2FF] transition-colors duration-300">
                      {{ formatIndex(index) }}
                    </span>
                    <span class="w-[12px] h-[12px] rounded-[4px] bg-[#FD855C] inline-block shrink-0" aria-hidden="true"></span>
                  </div>

                  <h3
                    v-if="item.title"
                    class="text-[18px] font-bold text-[#111218] leading-[1.25] mb-3"
                  >
                    {{ item.title }}
                  </h3>

                  <ul v-if="getServicePoints(item).length" class="space-y-1 text-[14px] text-[#627293] leading-[1.5]">
                    <li
                      v-for="(point, pIdx) in getServicePoints(item)"
                      :key="'m-pt-' + pIdx"
                      class="flex items-start gap-1"
                    >
                      <span class="w-[4px] h-[4px] rounded-full bg-[#627293] mt-[8px] shrink-0" aria-hidden="true"></span>
                      <span class="whitespace-pre-line">{{ point }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>

          <div
          class="flex items-center justify-center gap-[8px] mt-6" 
          :class="[`our-services-pagination-${props.swiperId}`]"></div>
        </div>

        <div v-if="servicesList.length > 0" class="hidden md:grid md:grid-cols-6 gap-5 xl:gap-6">
          <div
            v-for="(item, index) in servicesList"
            :key="'pc-' + (item.id || index)"
            v-motion
            :initial="{ opacity: 0, y: 36 }"
            :visible="{
              opacity: 1,
              y: 0,
              transition: { duration: 650, ease: 'easeOut', delay: index * 100 }
            }"
            :class="getPcCardSpanClass(index, servicesList.length)"
            class="service-card group bg-white rounded-[20px] p-5 pb-8 border border-[#E9EBF1] flex flex-col justify-between transition-all duration-300 hover:shadow-[2px_3px_6px_0px_#6253FC52]"
          >
            <div>
              <div class="flex items-start justify-between mb-16">
                <span class="text-[40px] font-bold leading-none text-[#9BC2FF] transition-colors duration-300">
                  {{ formatIndex(index) }}
                </span>
                <span
                  class="w-[12px] h-[12px] rounded-[4px] bg-[#FD855C] inline-block shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                  aria-hidden="true"
                ></span>
              </div>
              <h3
                v-if="item.title"
                class="text-[24px] font-bold text-[#111218] leading-[1.25] mb-3 transition-colors duration-300 group-hover:text-[#1763F5]"
              >
                {{ item.title }}
              </h3>

              <ul v-if="getServicePoints(item).length" class="space-y-1 text-[16px] text-[#627293] leading-[1.5]">
                <li
                  v-for="(point, pIdx) in getServicePoints(item)"
                  :key="'pc-pt-' + pIdx"
                  class="flex items-start gap-2"
                >
                  <span class="w-[4px] h-[4px] rounded-full bg-[#627293] mt-[8px] shrink-0 transition-colors duration-300 group-hover:bg-[#0043FF]" aria-hidden="true"></span>
                  <span class="whitespace-pre-line">{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div
          v-if="description"
          v-motion
          :initial="{ opacity: 0, y: 18 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 600, delay: 150, ease: 'easeOut' } }"
          class="mt-8 md:mt-12 text-[14px] md:text-[18px] text-[#627293] leading-[1.5]"
          v-html="formatDescription(description)"
        />
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  servicesList: {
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
  },
  swiperId: {
    type: String,
    default: 'services'
  }
})

const swiperRef = ref(null)
const paginationSelector = computed(() => `.our-services-pagination-${props.swiperId}`)

const onSwiper = (swiper) => {
  swiperRef.value = swiper
  if (swiper?.autoplay && !swiper.autoplay.running) {
    swiper.autoplay.start()
  }
}

const formatIndex = (index) => String(index + 1).padStart(2, '0')

const getServicePoints = (item) => {
  if (!item) return []
  return [1, 2, 3, 4, 5]
    .map((n) => item[`item_${n}`])
    .filter((val) => typeof val === 'string' && val.trim() !== '')
}

const getPcCardSpanClass = (index, total) => {
  if (total === 7) {
    if (index < 2) return 'md:col-span-3'
    return index < 5 ? 'md:col-span-2' : 'md:col-span-3'
  }
  if (total === 5) {
    return index < 2 ? 'md:col-span-3' : 'md:col-span-2'
  }
  if (total === 2 || total === 4) {
    return 'md:col-span-3'
  }
  return 'md:col-span-2'
}

const formatDescription = (val = '') => {
  return String(val)
    .replace(/(\r\n|\r|\n)/g, '<br>')
    .trim()
}
</script>

<style scoped>
:deep(.swiper-slide) {
  height: auto;
  box-sizing: border-box;
}

:deep(.swiper-pagination-bullet) {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #CCE0FF;
  opacity: 1;
  transition: all 0.3s ease;
  cursor: pointer;
  margin: 0 !important;
}

:deep(.swiper-pagination-bullet-active) {
  background-color: #1763F5;
}
</style>
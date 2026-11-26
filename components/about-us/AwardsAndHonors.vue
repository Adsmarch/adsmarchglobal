<template>
  <section class="w-full bg-[#F0F5FF] py-12 md:py-24 overflow-hidden">
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] lg:px-[64px] w-full">
      <div
        class="text-center mb-12"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, type: 'spring' } }"
      >
        <h2 class="text-[28px] sm:text-[32px] md:text-[48px] font-bold text-[#111218]">
          <span class="text-[#1763F5]">Awards</span> And <span class="text-[#1763F5]">Honors</span>
        </h2>
      </div>

      <div v-if="loading">
        <div class="block md:hidden">
          <div class="bg-white rounded-[16px] p-4 pb-6 shadow-[2px_3px_6px_#A9B3C652] animate-pulse">
            <div class="w-full aspect-[4/3] bg-[#E1EDFE]/70 rounded-[12px] mb-5"></div>
            <div class="h-5 bg-[#E1EDFE]/70 rounded w-3/4 mx-auto mb-2"></div>
            <div class="h-4 bg-[#E1EDFE]/50 rounded w-1/2 mx-auto"></div>
          </div>
        </div>

        <div class="hidden md:grid md:grid-cols-3 gap-6 animate-pulse">
          <div
            v-for="n in 3"
            :key="'skeleton-' + n"
            class="bg-white p-5 rounded-[16px] shadow-[2px_3px_6px_#A9B3C652] flex flex-col justify-between"
          >
            <div class="w-full aspect-[4/3] bg-[#E1EDFE]/70 rounded-[12px] mb-6"></div>
            <div class="space-y-3 text-center">
              <div class="h-6 bg-[#E1EDFE]/70 rounded w-4/5 mx-auto"></div>
              <div class="h-4 bg-[#E1EDFE]/50 rounded w-3/5 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>

      <template v-else-if="awardsList.length > 0">
        <div class="block md:hidden w-full">
          <Swiper
            :modules="[SwiperPagination, SwiperAutoplay]"
            :slides-per-view="1.05"
            :space-between="16"
            :loop="awardsList.length > 1"
            :autoplay="{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }"
            :pagination="{
              el: '.awards-pagination-m',
              clickable: true
            }"
            @swiper="onSwiper"
            class="w-full !overflow-visible"
          >
            <SwiperSlide
              v-for="(award, index) in awardsList"
              :key="'m-' + (award.id || index)"
              class="h-auto box-border shrink-0"
            >
              <div class="award-card h-full bg-white rounded-[12px] p-3 pb-6 border border-[#E9EBF1] flex flex-col justify-between transition-all duration-300">
                <div class="w-full aspect-[1/1] rounded-[4px] overflow-hidden bg-[#F7FAFF] mb-6 flex items-center justify-center">
                  <img
                    v-if="award.image"
                    :src="getFileUrl(award, award.image)"
                    :alt="award.title || 'Award Image'"
                    class="w-full h-full object-contain"
                    :loading="index < 2 ? 'eager' : 'lazy'"
                  />
                </div>

                <div class="flex items-center justify-between">
                  <img
                    src="~/assets/image/icon_left.svg"
                    alt="Left Laurel"
                    class="w-8 h-16 shrink-0 object-contain select-none pointer-events-none"
                  />
                  <div class="flex-1 text-center px-1 min-w-0">
                    <h3 class="text-[18px] font-bold text-[#111218] leading-[1.25] mb-1 break-keep">
                      {{ award.title }}
                    </h3>
                    <p
                      v-if="award.description"
                      class="text-[14px] text-[#627293] leading-[1.25] break-keep"
                      v-html="award.description"
                    />
                  </div>
                  <img
                    src="~/assets/image/icon_right.svg"
                    alt="Right Laurel"
                    class="w-8 h-16 shrink-0 object-contain select-none pointer-events-none"
                  />
                </div>
              </div>
            </SwiperSlide>
          </Swiper>

          <div class="awards-pagination-m flex items-center justify-center gap-[8px] mt-6"></div>
        </div>

        <div class="hidden md:grid md:grid-cols-3 gap-6 xl:gap-8">
          <div
            v-for="(award, index) in awardsList"
            :key="'pc-' + (award.id || award.title || index)"
            v-motion
            :initial="{ opacity: 0, y: 40 }"
            :visible-once="{
              opacity: 1,
              y: 0,
              transition: { duration: 700, type: 'spring', delay: (index % 3) * 120 }
            }"
            class="award-card group relative bg-white rounded-[20px] p-4 border border-[#E9EBF1] flex flex-col justify-between border-transparent transition-all duration-300 hover:-translate-y-1.05 hover:border-[#CCE0FF] hover:shadow-[2px_3px_6px_0_#6253FC52]"
          >
            <div class="w-full aspect-[1/1] rounded-[8px] overflow-hidden bg-[#F0F5FF] flex items-center justify-center mb-6">
              <img
                v-if="award.image"
                :src="getFileUrl(award, award.image)"
                :alt="award.title || 'Award Image'"
                class="w-full h-full object-contain"
                :loading="index < 3 ? 'eager' : 'lazy'"
              />
            </div>

            <div class="flex items-center justify-between gap-6">
              <img
                src="~/assets/image/icon_left.svg"
                alt="Left Laurel"
                class="w-10 h-20 shrink-0 object-contain select-none pointer-events-none transition-transform duration-300 group-hover:-translate-x-0.5"
              />

              <div class="flex-1 text-center px-1 min-w-0">
                <h3 class="text-[20px] font-bold text-[#111218] leading-[1.25] mb-1 transition-colors duration-300 group-hover:text-[#6253FC] break-keep">
                  {{ award.title }}
                </h3>
                <p
                  v-if="award.description"
                  class="text-[16px] text-[#627293] leading-[1.25] break-keep"
                  v-html="award.description"
                />
              </div>

              <img
                src="~/assets/image/icon_right.svg"
                alt="Right Laurel"
                class="w-10 h-20 shrink-0 object-contain select-none pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const { $pb } = useNuxtApp()

const awardsList = ref([])
const loading = ref(true)
const swiperRef = ref(null)

const onSwiper = (swiper) => {
  swiperRef.value = swiper
  if (swiper?.autoplay && !swiper.autoplay.running) {
    swiper.autoplay.start()
  }
}

const getFileUrl = (record, filename) => {
  if (!record || !filename) return ''
  return $pb.files.getURL(record, filename)
}

const parseSortOrder = (val) => {
  const str = String(val ?? '').trim()
  if (!str) return Number.POSITIVE_INFINITY
  const num = Number(str)
  return Number.isNaN(num) ? str : num
}

const sortAwardRecords = (list = []) => {
  return [...list].sort((a, b) => {
    const orderA = parseSortOrder(a?.sort)
    const orderB = parseSortOrder(b?.sort)

    if (typeof orderA === 'number' && typeof orderB === 'number') {
      if (orderA !== orderB) return orderA - orderB
    } else if (orderA !== orderB) {
      return String(orderA).localeCompare(String(orderB))
    }

    const timeA = new Date(a?.created || 0).getTime()
    const timeB = new Date(b?.created || 0).getTime()
    return timeA - timeB
  })
}

const fetchAwards = async () => {
  try {
    loading.value = true
    const resultList = await $pb.collection('awards_and_honors').getFullList({
      sort: 'sort,created',
      requestKey: null
    })
    awardsList.value = sortAwardRecords(resultList || [])
  } catch (error) {
    console.error('Failed to fetch awards_and_honors:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchAwards()
})
</script>

<style scoped>
:deep(.swiper-slide) {
  height: auto;
  box-sizing: border-box;
}

:deep(.awards-pagination-m .swiper-pagination-bullet) {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #CCE0FF;
  opacity: 1;
  transition: all 0.3s ease;
  cursor: pointer;
  margin: 0 !important;
}

:deep(.awards-pagination-m .swiper-pagination-bullet-active) {
  background-color: #6253FC;
}
</style>
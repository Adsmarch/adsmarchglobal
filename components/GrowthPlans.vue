<template>
  <section class="w-full bg-[#FAFCFE] py-12 md:py-24 overflow-hidden shadow-[0px_1px_2px_0px_#E9EBF1]">
    <div class="max-w-site mx-auto md:px-[32px] lg:px-[64px]">
      
      <div 
        class="text-left mb-8 lg:mb-12 max-w-[720px] px-[15px] md:px-0"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      >
        <h2 class="text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-[#111218] leading-[1.25]">
          One-Stop Growth Solutions.<br />
          <span class="text-[#1763F5]">Built Around Your Goals.</span>
        </h2>
      </div>

      <div v-if="loading" class="animate-pulse">
        <div class="block lg:hidden w-full mb-6 px-[15px] md:px-0">
          <div class="flex gap-3 overflow-x-auto pb-2">
            <div v-for="n in 3" :key="'sk-m-btn-' + n" class="h-12 w-36 bg-[#E1EDFE]/60 rounded-[8px] shrink-0"></div>
          </div>
        </div>

        <div class="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 px-[15px] md:px-0">
          <div class="w-full lg:w-[54.9%] flex flex-col">
            <div class="relative w-full h-[248px] sm:h-[480px] lg:h-[540px] rounded-[12px] md:rounded-[20px] bg-[#E1EDFE]/60"></div>
            <div class="mt-6 space-y-2">
              <div class="h-6 bg-[#E1EDFE]/60 rounded w-1/2"></div>
              <div class="h-4 bg-[#E1EDFE]/40 rounded w-full"></div>
            </div>
            <div class="mt-6 h-4 bg-[#E1EDFE]/30 rounded w-3/4"></div>
          </div>

          <div class="hidden lg:flex lg:w-[36.6%] flex-col gap-4 w-full">
            <div v-for="n in 5" :key="'sk-pc-btn-' + n" class="p-5 rounded-2xl border border-[#E9EBF1] bg-white h-[95px] flex items-center gap-3">
              <div class="w-12 h-12 bg-[#E1EDFE]/60 rounded-lg shrink-0"></div>
              <div class="h-5 bg-[#E1EDFE]/60 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>

      <div v-else>
        <div class="block lg:hidden w-full mb-6 px-[15px] md:px-0">
          <swiper
            :slides-per-view="'auto'"
            :space-between="12"
            class="w-full pb-2 plans-swiper !overflow-visible"
          >
            <swiper-slide 
              v-for="(item, index) in planData" 
              :key="'m-tab-' + (item.id || index)"
              class="!w-auto"
            >
              <button
                @click="currentIndex = index"
                class="flex items-center gap-3 px-4 py-2 rounded-[8px] border transition-all text-[14px] font-bold select-none bg-white cursor-pointer"
                :class="currentIndex === index 
                  ? ' border-[#CCE0FF] text-[#1763F5] shadow-[2px_3px_6px_0px_#6253FC52]' 
                  : ' border-[#E9EBF1] text-[#111218]'"
              >
                <GrowthPlanIcon :index="index" :size="32" />
                <span class="whitespace-nowrap">{{ item.title }}</span>
              </button>
            </swiper-slide>
          </swiper>
        </div>

        <div class="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 px-[15px] md:px-0">
          
          <div 
            class="w-full lg:w-[54.9%] flex flex-col"
            v-motion
            :initial="{ opacity: 0, scale: 0.95 }"
            :visible="{ opacity: 1, scale: 1, transition: { duration: 800 } }"
          >
            <div class="relative w-full h-[248px] sm:h-[480px] lg:h-[540px] rounded-[12px] md:rounded-[20px] overflow-hidden bg-[#CCE0FF]">
              <img
                v-for="(item, index) in planData"
                :key="item.id || index"
                :src="getFileUrl(item, item.image)"
                :alt="item.title"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-center select-none absolute inset-0 transition-opacity duration-500 ease-in-out"
                :class="currentIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0'"
              />
             
              <div 
                class="hidden lg:block absolute bottom-0 left-0 right-0 p-8 z-20"
                style="background: linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.64) 100%);"
              >
                <h3 class="relative z-10 text-[32px] font-bold mb-3 text-white">
                  {{ currentPlan?.title }}
                </h3>
                <p class="relative z-10 text-base text-[#E9EBF1] leading-[150%] max-w-xl">
                  {{ currentPlan?.description }}
                </p>
              </div>
            </div>

            <div class="block lg:hidden mt-6">
              <h3 class="text-[20px] font-bold mb-1 text-[#111218]">
                {{ currentPlan?.title }}
              </h3>
              <p class="text-[14px] text-[#627293] leading-[150%]">
                {{ currentPlan?.description }}
              </p>
            </div>

            <div class="mt-6 text-[12px] md:text-[14px] text-[#A9B3C6] leading-[150%] font-[400]">
              Acquire, Convert And Retain More Customers Through Performance Marketing, Creative Strategy, E-Commerce Optimization And Lifecycle Insights.
            </div>
          </div>

          <div class="hidden lg:flex lg:w-[36.6%] flex-col gap-4">
            <nuxt-link
              v-for="(item, index) in planData"
              :to="item.url"
              :key="'pc-tab-' + (item.id || index)"
              @mouseenter="currentIndex = index"
              class="group flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 cursor-pointer bg-white lg:min-h-[95px]"
              :class="currentIndex === index 
                ? ' border-[#CCE0FF] text-[#1763F5] shadow-[2px_3px_6px_0px_#6253FC52]' 
                : ' border-[#E9EBF1] shadow-none hover:border-[#CCE0FF] hover:shadow-[2px_3px_6px_0px_#A9B3C652]'"
            >
              <div class="flex items-center gap-3">
                <GrowthPlanIcon :index="index" :size="48" />
                <span 
                  class="font-bold lg:text-[16px] xl:text-[18px] 2xl:text-[20px] transition-colors"
                  :class="currentIndex === index ? 'text-[#1763F5]' : 'text-[#111218]'"
                >
                  {{ item.title }}
                </span>
              </div>
            </nuxt-link>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'

const { $pb } = useNuxtApp()

const currentIndex = ref(0)
const planData = ref([])
const loading = ref(true)

const getFileUrl = (record, filename) => {
  if (!record || !filename) return ''
  return $pb.files.getURL(record, filename)
}

const fetchGrowthSolutions = async () => {
  try {
    loading.value = true
    const resultList = await $pb.collection('growth_solutions').getFullList({
      sort: 'created',
      requestKey: null,
    })
    planData.value = resultList || []
  } catch (error) {
    console.error('Failed to fetch growth_solutions:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchGrowthSolutions()
})

const currentPlan = computed(() => planData.value[currentIndex.value] || {})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.plans-swiper :deep(.swiper-wrapper) {
  display: flex !important;
  box-sizing: border-box;
}
</style>

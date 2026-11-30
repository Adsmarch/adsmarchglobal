<template>
  <section
  v-if="storiesList.length > 0"
   class="w-full bg-[#FAFCFE] text-[#111218] py-12 md:py-24 overflow-hidden">
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] xl:px-[64px] w-full">
      <div
        class="text-center mb-8 md:mb-12"
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
      >
        <h2 class="text-[28px] sm:text-[36px] md:text-[44px] xl:text-[48px] font-bold tracking-[-0.02em] text-[#111218] leading-[1.2] w-[80%] md:w-auto mx-auto break-keep">
          Selected Success Stories
        </h2>
      </div>

      <div v-if="loading">
        <div class="block md:hidden animate-pulse">
          <div class="w-full aspect-[16/10] bg-[#E2E8F0] rounded-[14px] mb-5"></div>
          <div class="h-5 w-36 bg-[#E2E8F0] rounded mx-auto mb-5"></div>
          <div class="flex items-center justify-center gap-2">
            <span v-for="d in 5" :key="'sk-dot-' + d" class="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]"></span>
          </div>
        </div>

        <div class="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12 items-center animate-pulse">
          <div class="md:col-span-7">
            <div class="w-full aspect-[16/10] bg-[#E2E8F0] rounded-[16px]"></div>
          </div>
          <div class="md:col-span-5 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            <div v-for="r in 5" :key="'sk-row-' + r" class="py-5">
              <div class="h-5 w-3/5 bg-[#E2E8F0] rounded"></div>
            </div>
          </div>
        </div>
      </div>

      <template v-else-if="storiesList.length > 0">
        <div class="block md:hidden w-full">
          <Swiper
            :modules="[SwiperPagination, SwiperAutoplay]"
            :slides-per-view="1"
            :space-between="16"
            :loop="storiesList.length > 1"
            :autoplay="{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }"
            :pagination="{
              el: '.success-stories-pagination-m',
              clickable: true
            }"
            @swiper="onSwiper"
            @slideChange="onSlideChange"
            class="w-full"
          >
            <SwiperSlide
              v-for="(story, index) in storiesList"
              :key="'m-' + (story.id || index)"
              class="w-full"
            >
              <div class="flex flex-col items-center">
                <div class="w-full aspect-[3.4/1.9] rounded-[12px] overflow-hidden bg-[#F0F5FF] mb-4 flex items-center justify-center">
                  <img
                    v-if="story.imageUrl"
                    :src="story.imageUrl"
                    :alt="story.title || 'Success Story'"
                    class="w-full h-full object-cover object-center select-none"
                  />
                </div>

                <h3
                  class="text-[20px] font-bold leading-[1.25] text-center transition-colors duration-300 break-keep"
                  :class="activeIndex === index ? 'text-[#1763F5]' : 'text-[#111218]'"
                >
                  {{ story.title }}
                </h3>
              </div>
            </SwiperSlide>
          </Swiper>

          <div class="success-stories-pagination-m flex items-center justify-center gap-[8px] mt-8"></div>
        </div>

        <div
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 650, ease: 'easeOut' } }"
          class="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center"
        >
        <div class="md:col-span-7">
        <div class="relative w-full aspect-[8/4.5] rounded-[20px] overflow-hidden bg-[#F0F5FF] shadow-[0_1px_2px_#E9EBF1] min-h-[450px]">
            <img
            v-if="currentStory?.imageUrl"
            :key="currentStory.id || activeIndex"
            :src="currentStory.imageUrl"
            :alt="currentStory.title || 'Success Story'"
            class="w-full h-full object-cover object-center select-none"
            />
            <div
            v-else
            class="w-full h-full flex items-center justify-center text-[#F0F5FF] text-sm"
            >
            {{ currentStory?.title || '' }}
            </div>
        </div>
        </div>

          <div class="md:col-span-5 h-full">
            <ul class="h-full flex flex-col storiesListUl">
                <li
                v-for="(story, index) in storiesList"
                :key="'pc-' + (story.id || index)"
                @mouseenter="setActiveIndex(index)"
                @click="setActiveIndex(index)"
                class="story-item group relative flex-1 flex items-center justify-between py-4 px-5 cursor-pointer transition-all duration-200 select-none max-h-[100px]"
                >
                <span
                    class="text-[16px] lg:text-[18px] xl:text-[24px] leading-[1.25] transition-all duration-200 break-keep font-bold"
                    :class="activeIndex === index
                    ? 'text-[#1763F5]'
                    : 'text-[#1E2430] group-hover:text-[#1763F5] group-hover:translate-x-1'"
                >
                    {{ story.title }}
                </span>
                </li>
            </ul>
            </div>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const props = defineProps({
  storiesList: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const activeIndex = ref(0)
const swiperRef = ref(null)

const currentStory = computed(() => {
  if (!Array.isArray(props.storiesList) || props.storiesList.length === 0) {
    return null
  }
  return props.storiesList[activeIndex.value] || props.storiesList[0]
})

const setActiveIndex = (index) => {
  if (index >= 0 && index < props.storiesList.length) {
    activeIndex.value = index
  }
}

const onSwiper = (swiper) => {
  swiperRef.value = swiper
  activeIndex.value = swiper.realIndex ?? 0
  if (swiper?.autoplay && !swiper.autoplay.running) {
    swiper.autoplay.start()
  }
}

const onSlideChange = (swiper) => {
  activeIndex.value = swiper.realIndex ?? swiper.activeIndex ?? 0
}

watch(
  () => props.storiesList,
  () => {
    activeIndex.value = 0
  }
)
</script>

<style scoped>
.story-fade-enter-active,
.story-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.35s ease;
}

.story-fade-enter-from {
  opacity: 0;
  transform: scale(1.02);
}

.story-fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

:deep(.success-stories-pagination-m .swiper-pagination-bullet) {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #CCE0FF;
  opacity: 1;
  transition: all 0.3s ease;
  cursor: pointer;
  margin: 0 !important;
}

:deep(.success-stories-pagination-m .swiper-pagination-bullet-active) {
  background-color: #1763F5;
}
.storiesListUl li{
  border-bottom: 1px solid #E9EBF1;
}
.storiesListUl li:first-child{
  border-top: 1px solid #E9EBF1;
}
</style>
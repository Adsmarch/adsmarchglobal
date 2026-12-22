<template>
  <section id="team" class="w-full bg-white py-12 md:py-20 overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <!-- 标题 + 控制按钮 -->
      <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8 md:mb-12">
        <div>
          <p class="font-serif uppercase tracking-[0.2em] text-[11px] md:text-[13px] text-[#6C3FF0] mb-4 md:mb-5">
            Our People
          </p>
          <h2 class="text-[32px] sm:text-[40px] md:text-[52px] font-extrabold text-[#111218] leading-[1.15]">
            Life at AdsMarch
          </h2>
        </div>

        <!-- 左右箭头 + 播放/暂停 -->
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="上一张"
            class="w-[58px] h-[48px] rounded-[27px] border border-[#E1E4EC] bg-white flex items-center justify-center text-[#111218] transition-colors duration-300 hover:border-[#6C3FF0] hover:text-[#6C3FF0]"
            @click="slidePrev"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16 10H4M8.5 5L3.5 10L8.5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            class="h-[48px] min-w-[96px] px-6 rounded-full border border-[#E1E4EC] bg-white text-[15px] md:text-[16px] font-semibold text-[#111218] transition-colors duration-300 hover:border-[#6C3FF0] hover:text-[#6C3FF0]"
            @click="toggleAutoplay"
          >
            {{ playing ? 'Pause' : 'Play' }}
          </button>

          <button
            type="button"
            aria-label="下一张"
            class="w-[58px] h-[48px] rounded-[27px] border border-[#E1E4EC] bg-white flex items-center justify-center text-[#111218] transition-colors duration-300 hover:border-[#6C3FF0] hover:text-[#6C3FF0]"
            @click="slideNext"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M11.5 5L16.5 10L11.5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <!-- 轮播 -->
      <Swiper
        :modules="[SwiperNavigation, SwiperAutoplay]"
        :slides-per-view="1"
        :space-between="16"
        :loop="bannerImages.length > 1"
        :autoplay="{ delay: 2000, disableOnInteraction: false, enabled: false }"
        :breakpoints="{
          768: { slidesPerView: 2, spaceBetween: 24 }
        }"
        @swiper="onSwiper"
        class="people-swiper w-full"
      >
        <SwiperSlide v-for="(filename, idx) in bannerImages" :key="'people-' + filename + '-' + idx">
          <div class="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#EDEFF6]">
            <img
              :src="getFileUrl(record, filename, '1200x0')"
              :srcset="
                [400, 1200]
                  .map((w) => `${getFileUrl(record, filename, `${w}x0`)} ${w}w`)
                  .join(', ')
              "
              sizes="(min-width: 768px) 50vw, 100vw"
              :alt="'Life at AdsMarch ' + (idx + 1)"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-center select-none"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'

const { $pb } = useNuxtApp()

const record = ref(null)
const swiperRef = ref(null)
const playing = ref(false)

const getFileUrl = (rec, filename, thumb) => {
  if (!rec || !filename) return ''
  return $pb.files.getURL(rec, filename, thumb ? { thumb } : {})
}

const bannerImages = computed(() => {
  const img = record.value?.image
  if (!img) return []
  return Array.isArray(img) ? img.filter(Boolean) : [img]
})

const fetchData = async () => {
  try {
    const list = await $pb.collection('we_are_doing').getFullList({
      sort: 'created',
      requestKey: null
    })
    record.value = list?.[0] || null
  } catch (error) {
    console.error('Failed to fetch we_are_doing:', error)
  }
}

onMounted(() => {
  fetchData()
})

const onSwiper = (swiper) => {
  swiperRef.value = swiper
  // 初始为暂停状态，按钮显示 Play
  swiper.autoplay?.stop()
  playing.value = false
}

const slidePrev = () => swiperRef.value?.slidePrev()
const slideNext = () => swiperRef.value?.slideNext()

// 切换自动播放 / 暂停
const toggleAutoplay = () => {
  const swiper = swiperRef.value
  if (!swiper) return

  if (playing.value) {
    swiper.autoplay?.stop()
    playing.value = false
  } else {
    swiper.autoplay?.start()
    playing.value = true
  }
}

onBeforeUnmount(() => {
  swiperRef.value?.autoplay?.stop()
})
</script>

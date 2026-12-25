<template>
  <section class="service-card-section w-full py-14 md:py-20 overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <!-- 标题 + 左右箭头 -->
      <div class="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-12">
        <h2 class="section-title">Our services</h2>
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="上一组"
            class="nav-btn"
            @click="slidePrev"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M12 4L6 10L12 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="下一组"
            class="nav-btn"
            @click="slideNext"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M8 4L14 10L8 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <!-- 服务卡片轮播 -->
      <Swiper
        v-if="services.length"
        :modules="[SwiperNavigation, SwiperAutoplay]"
        :slides-per-view="1"
        :space-between="14"
        :loop="services.length > 4"
        :rewind="services.length <= 4"
        :autoplay="{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }"
        :breakpoints="{
          640: { slidesPerView: 2, spaceBetween: 16 },
          970: { slidesPerView: 3, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 24 }
        }"
        @swiper="onSwiper"
        class="services-swiper w-full"
      >
        <SwiperSlide v-for="item in services" :key="item.id">
          <article class="card">
            <div class="card-head">
              <span class="card-no">{{ item.number }}</span>
            </div>
            <h3 v-if="item.title" class="card-title">{{ item.title }}</h3>
            <p v-if="item.desc" class="card-desc">{{ item.desc }}</p>
          </article>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'

const { $pb } = useNuxtApp()

const records = ref([])
const swiperRef = ref(null)

// number 补零为两位纯数字序号
const formatNumber = (val) => {
  const num = Math.floor(Number(val))
  if (Number.isNaN(num)) return ''
  return String(num).padStart(2, '0')
}

const services = computed(() =>
  [...records.value]
    .sort((a, b) => {
      const diff = Number(a?.number ?? 0) - Number(b?.number ?? 0)
      if (diff !== 0) return diff
      return new Date(a?.created || 0).getTime() - new Date(b?.created || 0).getTime()
    })
    .map((r) => ({
      id: r?.id,
      number: formatNumber(r?.number),
      title: String(r?.title || '').trim(),
      desc: String(r?.desc || '').trim()
    }))
)

const fetchData = async () => {
  try {
    const list = await $pb.collection('services').getFullList({
      sort: 'number,created',
      requestKey: null
    })
    records.value = list || []
  } catch (error) {
    console.error('Failed to fetch services:', error)
  }
}

onMounted(fetchData)

const onSwiper = (swiper) => {
  swiperRef.value = swiper
}

const slidePrev = () => swiperRef.value?.slidePrev()
const slideNext = () => swiperRef.value?.slideNext()
</script>

<style scoped>
.service-card-section {
  background: linear-gradient(125deg, #f3f0ff, #f8f9ff);
}

.section-title {
  font-size: clamp(30px, 3.6vw, 52px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.045em;
  color: #14152c;
  margin: 0;
}

/* 圆形箭头按钮 */
.nav-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid #dcd9f2;
  background: transparent;
  color: #14152c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}
.nav-btn:hover {
  border-color: #5e40ec;
  color: #5e40ec;
  background: #fff;
}

/* 卡片等高：slide 拉伸对齐，描述区撑满剩余高度 */
/* swiper 自带 overflow:hidden，预留上移空间避免 hover 时卡片上边框被裁切 */
.services-swiper {
  padding-top: 6px;
  margin-top: -6px;
}
.services-swiper :deep(.swiper-wrapper) {
  align-items: stretch;
}
.services-swiper :deep(.swiper-slide) {
  height: auto;
  display: flex;
}
.card {
  flex: 1;
  height: auto;
  background: #fff;
  border: 1px solid #e6e3fa;
  border-radius: 14px;
  padding: 26px 24px 30px;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.3s, transform 0.3s;
}
.card:hover {
  box-shadow: 0 14px 34px #383b9f1a;
  transform: translateY(-3px);
}
.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 26px;
}
.card-no {
  font-size: 15px;
  font-weight: 700;
  color: #5e40ec;
}

.card-title {
  font-size: clamp(19px, 1.5vw, 22px);
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: #14152c;
  margin: 0 0 14px;
}
.card-desc {
  font-size: 14px;
  line-height: 1.85;
  color: #505873;
  margin: 0;
}
</style>

<template>
  <section class="about-section w-full bg-[#FAFCFE]">
    <div class="py-12 md:py-24 max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <div
        v-if="titleName"
        v-motion
        :initial="{ opacity: 0, y: 50 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
        class="mb-8 md:mb-12"
      >
        <h2
          class="section-title text-[28px] sm:text-[36px] md:text-[48px] font-bold text-[#111218]"
          v-html="titleName"
        />
      </div>

      <div v-if="loading" class="animate-pulse">
        <div class="w-full h-[232px] sm:h-[300px] md:h-[400px] rounded-[12px] md:rounded-[20px] bg-[#E1EDFE]/60 mb-8 md:mb-12"></div>
        <div class="space-y-8 md:space-y-12">
          <div v-for="g in 3" :key="'sk-g-' + g">
            <div class="h-6 w-40 rounded bg-[#E1EDFE]/70 mb-3"></div>
            <div class="h-4 w-3/5 rounded bg-[#E1EDFE]/50 mb-4"></div>
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-4 md:gap-5">
              <div v-for="n in 4" :key="'sk-c-' + g + '-' + n" class="h-[120px] rounded-[12px] bg-[#E1EDFE]/40"></div>
            </div>
          </div>
        </div>
      </div>

      <template v-else>
        <div
          v-if="bannerImages.length"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 150 } }"
          class="mb-8 md:mb-12"
        >
          <Swiper
            :modules="[SwiperAutoplay]"
            :slides-per-view="1"
            :space-between="16"
            :loop="bannerImages.length > 1"
            :breakpoints="{ 768: { slidesPerView: 1.8, spaceBetween: 24 } }"
            :speed="600"
            :autoplay="{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }"
            class="about-drive-swiper"
          >
            <SwiperSlide v-for="(filename, idx) in bannerImages" :key="'banner-' + filename + '-' + idx">
              <div class="w-full aspect-[3/2] rounded-[12px] md:rounded-[20px] overflow-hidden bg-[#CCE0FF]">
                <img
                  :src="getFileUrl(record, filename, '1200x0')"
                  :srcset="
                    [400, 1200]
                      .map((w) => `${getFileUrl(record, filename, `${w}x0`)} ${w}w`)
                      .join(', ')
                  "
                  sizes="(min-width: 768px) 70vw, 100vw"
                  alt="AdsMarch team and culture"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover object-center select-none"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <div v-if="groups.length" class="space-y-8 md:space-y-12">
          <div
            v-for="(group, gi) in groups"
            :key="'group-' + group.key"
            v-motion
            :initial="{ opacity: 0, y: 40 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 700, type: 'spring', delay: gi * 80 } }"
          >
            <h3
              v-if="group.title"
              class="mb-2 md:mb-3 text-[20px] md:text-[32px] font-bold leading-[1.25] text-[#1763F5]"
            >
              {{ group.title }}
            </h3>
            <p
              v-if="group.description"
              class="mb-2 md:mb-3 text-[14px] md:text-[18px] leading-[1.5] text-[#627293]"
            >
              {{ group.description }}
            </p>

            <div
              v-if="group.cards.length"
              class="mb-2 md:mb-3 grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3 xl:grid-cols-4"
            >
              <div
                v-for="(card, ci) in group.cards"
                :key="'card-' + group.key + '-' + (card.id || ci)"
                v-motion
                :initial="{ opacity: 0, y: 30 }"
                :visible="{ opacity: 1, y: 0, transition: { duration: 650, type: 'spring', delay: ci * 80 } }"
                class="flex flex-col rounded-[12px] bg-[#EDF3FF] p-3 md:p-5"
              >
                <h4
                  v-if="card.title"
                  class="mb-1 md:mb-2 text-[16px] md:text-[20px] font-bold leading-[1.25] text-[#111218]"
                >
                  {{ card.title }}
                </h4>
                <p
                  v-if="card.description"
                  class="text-[12px] md:text-[16px] leading-[1.5] text-[#627293]"
                >
                  {{ card.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'

const { $pb } = useNuxtApp()

const record = ref(null)
const loading = ref(true)

const getFileUrl = (rec, filename, thumb) => {
  if (!rec || !filename) return ''
  return $pb.files.getURL(rec, filename, thumb ? { thumb } : {})
}

const titleName = computed(() => String(record.value?.title_name || '').trim())

const bannerImages = computed(() => {
  const img = record.value?.image
  if (!img) return []
  return Array.isArray(img) ? img.filter(Boolean) : [img]
})

const getExpanded = (rec, field) => {
  const expanded = rec?.expand?.[field]
  if (!expanded) return []
  return Array.isArray(expanded) ? expanded : [expanded]
}

const groups = computed(() => {
  const rec = record.value
  if (!rec) return []

  return [1, 2, 3]
    .map((n) => {
      const cards = getExpanded(rec, `item_${n}`)
        .map((c) => ({
          id: c?.id,
          title: String(c?.title || '').trim(),
          description: String(c?.description || '').trim()
        }))
        .filter((c) => c.title || c.description)

      return {
        key: n,
        title: String(rec[`title_${n}`] || '').trim(),
        description: String(rec[`description_${n}`] || '').trim(),
        cards
      }
    })
    .filter((g) => g.title || g.description || g.cards.length)
})

const fetchData = async () => {
  try {
    loading.value = true
    const list = await $pb.collection('we_are_doing').getFullList({
      sort: 'created',
      expand: 'item_1,item_2,item_3',
      requestKey: null
    })
    record.value = list?.[0] || null
  } catch (error) {
    console.error('Failed to fetch we_are_doing:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.section-title :deep(span) {
  color: #1763F5;
}

.about-drive-swiper {
  width: auto;
}
@media (min-width: 768px) {
  .about-drive-swiper {
    margin-right: calc(-1 * (max(0px, (100vw - 1440px) / 2) + 32px));
  }
}
@media (min-width: 1280px) {
  .about-drive-swiper {
    margin-right: calc(-1 * (max(0px, (100vw - 1440px) / 2) + 64px));
  }
}

.about-section {
  overflow-x: clip;
}
</style>

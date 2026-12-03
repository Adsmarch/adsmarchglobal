<template>
  <main class="min-h-screen bg-[#F8FAFC] text-[#111218]">
    <ServicesTop
      :data="pageData"
      :banner-url="bannerUrl"
      :banner-mobile-url="bannerMobileUrl"
      :loading="loading"
    />

    <OurServices
      :services-list="ourServicesList"
      :title="pageData.module_two_title || ''"
      :description="pageData.our_services_description || ''"
      :loading="loading"
      swiper-id="one"
    />

    <OurServices
      v-if="ourServices2List.length > 0"
      :services-list="ourServices2List"
      :title="pageData.module_two_title_2 || ''"
      :description="pageData.our_services_description_2 || ''"
      :loading="loading"
      swiper-id="two"
    />

    <SuccessStories
      :stories-list="successStoriesList"
      :loading="loading"
    />

    <GrowingTogether
      :partners-list="partnersList"
      :title="pageData.growing_title || ''"
      :description="pageData.growing_desc || ''"
      :loading="loading"
    />

    <GrowthBanner
      :jump-text="jumpText"
      :jump-banner-pc-url="jumpBannerPcUrl"
      :jump-banner-m-url="jumpBannerMUrl"
    />
  </main>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import ServicesTop from '@/components/services/ServicesTop.vue'
import OurServices from '@/components/services/OurServices.vue'
import SuccessStories from '@/components/services/SuccessStories.vue'
import GrowingTogether from '@/components/services/GrowingTogether.vue'
import GrowthBanner from '@/components/services/GrowthBanner.vue'

const { $pb } = useNuxtApp()
const route = useRoute()

const loading = ref(true)
const pageData = ref({})
const bannerUrl = ref('')
const bannerMobileUrl = ref('')
const ourServicesList = ref([])
const ourServices2List = ref([])
const successStoriesList = ref([])
const partnersList = ref([])
const jumpText = ref('')
const jumpBannerPcUrl = ref('')
const jumpBannerMUrl = ref('')

const currentSlug = computed(() =>
  String(route.params.slug || route.params.id || '').trim()
)

const fetchPageData = async () => {
  loading.value = true
  pageData.value = {}
  bannerUrl.value = ''
  bannerMobileUrl.value = ''
  ourServicesList.value = []
  ourServices2List.value = []
  successStoriesList.value = []
  partnersList.value = []
  jumpText.value = ''
  jumpBannerPcUrl.value = ''
  jumpBannerMUrl.value = ''

  try {
    if (!currentSlug.value) return

    const safeSlug = currentSlug.value.replace(/"/g, '\\"')
    const record = await $pb
      .collection('service_main')
      .getFirstListItem(`slug = "${safeSlug}"`, {
        expand: 'our_services,our_services_2,success_stories,partners',
        requestKey: null
      })

    if (record) {
      pageData.value = record

      if (record.banner && typeof record.banner === 'string') {
        bannerUrl.value = $pb.files.getURL(record, record.banner)
      }

      if (record.banner_m && typeof record.banner_m === 'string') {
        bannerMobileUrl.value = $pb.files.getURL(record, record.banner_m)
      } else if (bannerUrl.value) {
        bannerMobileUrl.value = bannerUrl.value
      }

      if (Array.isArray(record.expand?.our_services)) {
        ourServicesList.value = record.expand.our_services
      }

      if (Array.isArray(record.expand?.our_services_2)) {
        ourServices2List.value = record.expand.our_services_2
      }

      if (Array.isArray(record.expand?.success_stories)) {
        successStoriesList.value = record.expand.success_stories.map((story) => {
          const imageName =
            story.image && typeof story.image === 'string' ? story.image : ''

          return {
            ...story,
            imageUrl: imageName
              ? $pb.files.getURL(story, imageName, { thumb: '1200x0' })
              : '',
            imageSrcset: imageName
              ? [400, 1200, 1920]
                  .map(
                    (w) =>
                      `${$pb.files.getURL(story, imageName, { thumb: `${w}x0` })} ${w}w`
                  )
                  .join(', ')
              : ''
          }
        })
      }

      if (Array.isArray(record.expand?.partners)) {
        partnersList.value = record.expand.partners.map((partner) => ({
          ...partner,
          logoUrl:
            partner.logo && typeof partner.logo === 'string'
              ? $pb.files.getURL(partner, partner.logo)
              : ''
        }))
      }

      jumpText.value = record.jump_text || ''

      if (record.jump_banner_pc && typeof record.jump_banner_pc === 'string') {
        jumpBannerPcUrl.value = $pb.files.getURL(record, record.jump_banner_pc)
      }

      if (record.jump_banner_m && typeof record.jump_banner_m === 'string') {
        jumpBannerMUrl.value = $pb.files.getURL(record, record.jump_banner_m)
      } else if (jumpBannerPcUrl.value) {
        jumpBannerMUrl.value = jumpBannerPcUrl.value
      }
    }
  } catch (err) {
    if (err?.status !== 404) {
      console.warn('获取 service_main 数据失败:', err?.message || err)
    }
  } finally {
    loading.value = false
  }
}

watch(
  () => route.params.slug || route.params.id,
  () => {
    fetchPageData()
  }
)

onMounted(() => {
  fetchPageData()
})
</script>
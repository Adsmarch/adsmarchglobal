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
      :description="pageData.our_services_description || ''"
      :loading="loading"
    />

    <SuccessStories
      :stories-list="successStoriesList"
      :loading="loading"
    />

    <GrowingTogether
      :partners-list="partnersList"
      :description="pageData.growing_desc || ''"
      :loading="loading"
    />
  </main>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import ServicesTop from '@/components/services/ServicesTop.vue'
import OurServices from '@/components/services/OurServices.vue'
import SuccessStories from '@/components/services/SuccessStories.vue'
import GrowingTogether from '@/components/services/GrowingTogether.vue'

const { $pb } = useNuxtApp()
const route = useRoute()

const loading = ref(true)
const pageData = ref({})
const bannerUrl = ref('')
const bannerMobileUrl = ref('')
const ourServicesList = ref([])
const successStoriesList = ref([])
const partnersList = ref([])

const currentSlug = computed(() =>
  String(route.params.slug || route.params.id || '').trim()
)

const fetchPageData = async () => {
  loading.value = true
  pageData.value = {}
  bannerUrl.value = ''
  bannerMobileUrl.value = ''
  ourServicesList.value = []
  successStoriesList.value = []
  partnersList.value = []

  try {
    if (!currentSlug.value) return

    const safeSlug = currentSlug.value.replace(/"/g, '\\"')
    const record = await $pb
      .collection('service_main')
      .getFirstListItem(`slug = "${safeSlug}"`, {
        expand: 'our_services,success_stories,partners',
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

      if (Array.isArray(record.expand?.success_stories)) {
        successStoriesList.value = record.expand.success_stories.map((story) => ({
          ...story,
          imageUrl:
            story.image && typeof story.image === 'string'
              ? $pb.files.getURL(story, story.image)
              : ''
        }))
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
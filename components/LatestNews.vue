<template>
  <section ref="sectionRef" class="w-full bg-[#FAFCFE] pt-12 pb-16 md:py-24 overflow-hidden">
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] lg:px-[64px]">
      <div
        class="mb-8 md:mb-12"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
      >
        <h2 class="text-[32px] sm:text-[40px] md:text-[48px] font-bold text-[#111218] leading-[1.25] mb-3 md:mb-4">
          The Latest News From <span class="text-[#1763F5]">AdsMarch</span>
        </h2>
        <p class="text-[16px] md:text-[18px] text-[#627293] leading-[1.5] max-w-[720px]">
          Explore How Our Teams Address Growth Challenges With Data-Informed Strategies, Creative Iteration And Accountable Execution.
        </p>
      </div>

      <div
        class="flex flex-col md:flex-row md:items-center gap-1 md:gap-5 mb-8 md:mb-12"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600, delay: 100 } }"
      >
        <span class="text-[20px] font-bold text-[#111218] shrink-0">Filter:</span>

        <div class="flex items-center gap-1 md:gap-5 overflow-x-auto no-scrollbar -mx-[15px] px-[15px] md:mx-0 md:px-0 py-1">
          <button
            v-for="cat in dynamicCategories"
            :key="cat.value"
            type="button"
            @click="handleCategoryChange(cat.value)"
            class="md:px-6 md:py-2 px-5 py-0 pb-0.5 rounded-[80px] text-[14px] md:text-[16px] transition-all duration-300 cursor-pointer capitalize shrink-0 whitespace-nowrap h-[32px] md:h-[40px]"
            :class="currentCategory === cat.value
              ? 'bg-[#6253FC] text-white'
              : 'bg-transparent text-[#627293] hover:text-[#1763F5]'"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div v-if="isLoading">
        <div class="grid grid-cols-1 gap-5 md:hidden mb-8">
          <div v-for="n in 6" :key="'m-sk-' + n" class="bg-white rounded-[16px] p-4 border border-[#CCE0FF]/40 animate-pulse min-h-[340px]">
            <div class="w-full h-[180px] rounded-[12px] bg-[#E1EDFE]/60 mb-4"></div>
            <div class="h-4 bg-[#E1EDFE]/60 rounded w-16 mb-2"></div>
            <div class="h-5 bg-[#E1EDFE]/60 rounded-md w-3/4 mb-3"></div>
            <div class="space-y-2 mb-4">
              <div class="h-4 bg-[#E1EDFE]/40 rounded w-full"></div>
              <div class="h-4 bg-[#E1EDFE]/40 rounded w-5/6"></div>
            </div>
          </div>
        </div>
        <div class="hidden md:flex flex-col gap-6 mb-14">
          <div v-for="n in 6" :key="'pc-sk-' + n" class="bg-white rounded-[24px] p-5 border border-[#CCE0FF]/40 animate-pulse flex items-center gap-8 min-h-[240px]">
            <div class="w-[360px] lg:w-[400px] h-[210px] rounded-[16px] bg-[#E1EDFE]/60 shrink-0"></div>
            <div class="flex-1 space-y-3">
              <div class="h-4 bg-[#E1EDFE]/60 rounded w-20"></div>
              <div class="h-7 bg-[#E1EDFE]/60 rounded-md w-4/5"></div>
              <div class="space-y-2 pt-2">
                <div class="h-4 bg-[#E1EDFE]/40 rounded w-full"></div>
                <div class="h-4 bg-[#E1EDFE]/40 rounded w-3/4"></div>
              </div>
              <div class="h-3 bg-[#E1EDFE]/50 rounded w-24 pt-3"></div>
            </div>
          </div>
        </div>
      </div>

      <div v-else>
        <div class="hidden md:block">
          <template v-if="pcList.length > 0">
            <div class="flex flex-col gap-6">
              <NuxtLink
                v-for="(item, index) in pcList"
                :key="'pc-' + (item.id || index)"
                :to="`/article/${item.slug || item.id}`"
                class="bg-white rounded-[20px] p-5 border border-[#E9EBF1] hover:border-[#6253FC] hover:bg-[#EDF3FF] hover:shadow-[2px_3px_6px_0px_#6253FC52] transition-all duration-300 flex items-center gap-4 md:gap-[60px] group"
              >
                <div class="news-cover-pc w-[33%] rounded-[8px] overflow-hidden bg-[#EDF3FF] shrink-0">
                  <BoosterPicture
                    v-if="item.cover_image && item._coverSources?.length"
                    :sources="item._coverSources"
                    :formats="['webp', 'avif', 'jpg|jpeg|png']"
                    :alt="item.title || 'News cover'"
                    :title="item.title || 'News cover'"
                    class="block w-full h-full"
                  />
                </div>

                <div class="flex-1 flex flex-col justify-between py-2 pr-4 min-w-0">
                  <div>
                    <span class="text-[14px] md:text-[20px] font-bold text-[#1763F5] group-hover:text-[#6253FC] capitalize block mb-3 md:mb-6">
                      {{ formatCategory(item.category) }}
                    </span>
                    <h3 class="text-[20px] md:text-[24px] font-bold text-[#111218] line-clamp-2 mb-2 md:mb-3 leading-[1.25] transition-colors">
                      {{ item.title }}
                    </h3>
                    <div
                      class="text-[14px] md:text-[16px] text-[#627293] leading-[1.5] line-clamp-2 mb-3 md:mb-6"
                      v-html="item.shortdesc"
                    />
                  </div>
                  <div class="text-[12px] md:text-[14px] text-[#A9B3C6]">
                    {{ item.publish_date || item.created?.split(' ')[0] }}
                  </div>
                </div>
              </NuxtLink>
            </div>

            <div v-if="pcTotalPages > 1" class="flex items-center justify-center gap-6 pt-2">
              <button
                v-if="pcPage > 1"
                type="button"
                @click="handlePcPageChange(pcPage - 1)"
                class="w-8 h-8 rounded-lg flex items-center justify-center text-[#A9B3C6] hover:text-[#1763F5] cursor-pointer"
              >
                &lt;
              </button>
              <template v-for="(page, idx) in paginationItems" :key="'page-' + idx">
                <span v-if="page === '...'" class="w-9 h-9 flex items-center justify-center text-[#A9B3C6]">...</span>
                <button
                  v-else
                  type="button"
                  @click="handlePcPageChange(page)"
                  class="w-8 h-8 rounded-lg flex items-center justify-center text-[16px] cursor-pointer font-bold"
                  :class="pcPage === page ? 'text-[#1763F5]' : 'text-[#A9B3C6]'"
                >
                  {{ page }}
                </button>
              </template>
              <button
                v-if="pcPage < pcTotalPages"
                type="button"
                @click="handlePcPageChange(pcPage + 1)"
                class="w-8 h-8 rounded-lg flex items-center justify-center text-[#A9B3C6] hover:text-[#1763F5] cursor-pointer"
              >
                &gt;
              </button>
            </div>
          </template>

          <div v-else class="text-center py-16 text-[#A9B3C6] bg-white rounded-[20px] border border-[#E9EBF1]">
            No articles found in this category.
          </div>
        </div>

        <div class="block md:hidden">
          <div class="grid grid-cols-1 gap-5">
            <NuxtLink
              v-for="(item, index) in mobileList"
              :key="'m-' + (item.id || index)"
              :to="`/article/${item.slug || item.id}`"
              class="w-full bg-white rounded-[16px] p-4 border border-[#E9EBF1] active:border-[#6253FC] transition-colors flex flex-col justify-between block"
            >
              <div>
                <div class="news-cover-m w-full h-[174px] rounded-[4px] overflow-hidden mb-6 bg-[#EDF3FF]">
                  <BoosterPicture
                    v-if="item.cover_image && item._coverSources?.length"
                    :sources="item._coverSources"
                    :formats="['webp', 'avif', 'jpg|jpeg|png']"
                    :alt="item.title || 'News cover'"
                    :title="item.title || 'News cover'"
                    class="block w-full h-full"
                  />
                </div>
                <span class="text-[14px] font-bold text-[#1763F5] capitalize block mb-3">
                  {{ formatCategory(item.category) }}
                </span>
                <h3 class="text-[20px] font-bold text-[#111218] line-clamp-2 mb-2 leading-[1.25]">
                  {{ item.title }}
                </h3>
                <div
                  class="text-[14px] text-[#627293] leading-[1.5] line-clamp-3 mb-3"
                  v-html="item.shortdesc"
                />
              </div>
              <div class="text-[12px] text-[#627293]">
                {{ item.publish_date || item.created?.split(' ')[0] }}
              </div>
            </NuxtLink>
          </div>

          <div v-if="hasMoreMobile" class="text-center pb-4">
            <button
              type="button"
              @click="handleLoadMoreMobile"
              :disabled="loadingMore"
              class="text-[#6253FC] font-bold text-[14px] py-2 px-4 cursor-pointer flex items-center justify-center gap-1.5 m-auto"
            >
              <span>{{ loadingMore ? 'Loading...' : 'Explore More' }}</span>
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none" class="mt-0.5">
                <path d="M-0.000312805 1.192L1.19169 0L3.83969 2.728L6.48769 0L7.67969 1.192L3.83969 5.04L-0.000312805 1.192Z" fill="#6253FC" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import BoosterPicture from '#booster/components/BoosterPicture.vue'

const { $pb } = useNuxtApp()

const sectionRef = ref(null)
const switching = ref(false)

const ARTICLE_FIELDS = [
  'id',
  'collectionId',
  'collectionName',
  'slug',
  'title',
  'shortdesc',
  'category',
  'cover_image',
  'publish_date',
  'created'
].join(',')

const pcPerPage = 9
const mobilePerPage = 6

const escapeFilter = (val) => String(val ?? '').replace(/"/g, '\\"')

const getQueryFilter = (categoryValue = 'all') => {
  let filterStr = 'select = "published"'
  if (categoryValue !== 'all') {
    filterStr += ` && category = "${escapeFilter(categoryValue)}"`
  }
  return filterStr
}

const getFileUrl = (record, filename, thumb) => {
  if (!record || !filename) return ''
  return $pb.files.getURL(record, filename, thumb ? { thumb } : {})
}

const buildNewsCoverSources = (item) => {
  if (!item?.cover_image) return []

  const url = getFileUrl(item, item.cover_image, '600x0')

  return [
    {
      src: url,
      width: 1000,
      height: 571,
      sizes: {
        sm: '100vw',
        md: '30vw',
        lg: '30vw',
        xl: '360px'
      },
      modifiers: { fit: 'cover' }
    }
  ]
}

const mapWithCoverSources = (items = []) =>
  items.map((item) => ({
    ...item,
    _coverSources: buildNewsCoverSources(item)
  }))

const formatCategory = (category) => {
  if (!category) return 'News'
  const value = Array.isArray(category) ? category[0] : category
  return String(value).replace(/-/g, ' ')
}

const fetchCategoriesData = async () => {
  const records = await $pb.collection('article').getFullList({
    filter: 'select = "published"',
    fields: 'category',
    requestKey: null
  })

  const categoriesSet = new Set()
  for (const item of records) {
    if (!item.category) continue
    if (Array.isArray(item.category)) {
      item.category.forEach((cat) => categoriesSet.add(cat))
    } else {
      categoriesSet.add(item.category)
    }
  }

  return [
    { label: 'All', value: 'all' },
    ...Array.from(categoriesSet).map((cat) => ({
      label: String(cat).replace(/-/g, ' '),
      value: cat
    }))
  ]
}

const fetchPcListData = async (page = 1, categoryValue = 'all') => {
  const resultList = await $pb.collection('article').getList(page, pcPerPage, {
    sort: '-created',
    filter: getQueryFilter(categoryValue),
    fields: ARTICLE_FIELDS,
    requestKey: null
  })

  return {
    items: mapWithCoverSources(resultList.items || []),
    page: resultList.page || 1,
    totalPages: resultList.totalPages || 1
  }
}

const fetchMobileListData = async (page = 1, categoryValue = 'all') => {
  const resultList = await $pb.collection('article').getList(page, mobilePerPage, {
    sort: '-created',
    filter: getQueryFilter(categoryValue),
    fields: ARTICLE_FIELDS,
    requestKey: null
  })

  return {
    items: mapWithCoverSources(resultList.items || []),
    page: resultList.page || 1,
    totalPages: resultList.totalPages || 1
  }
}

const { data, pending } = await useAsyncData('latest-news-init', async () => {
  const [categories, pcRes, mobileRes] = await Promise.all([
    fetchCategoriesData(),
    fetchPcListData(1, 'all'),
    fetchMobileListData(1, 'all')
  ])

  return {
    categories,
    pc: pcRes,
    mobile: mobileRes
  }
})

const dynamicCategories = ref(
  data.value?.categories?.length
    ? data.value.categories
    : [{ label: 'All', value: 'all' }]
)
const currentCategory = ref('all')

const pcList = ref(data.value?.pc?.items || [])
const pcPage = ref(data.value?.pc?.page || 1)
const pcTotalPages = ref(data.value?.pc?.totalPages || 1)

const mobileList = ref(data.value?.mobile?.items || [])
const mobilePage = ref(data.value?.mobile?.page || 1)
const mobileTotalPages = ref(data.value?.mobile?.totalPages || 1)
const loadingMore = ref(false)

const isLoading = computed(() => pending.value || switching.value)
const hasMoreMobile = computed(() => mobilePage.value < mobileTotalPages.value)

const handleCategoryChange = async (catValue) => {
  if (currentCategory.value === catValue) return
  currentCategory.value = catValue
  switching.value = true
  pcPage.value = 1
  mobilePage.value = 1

  try {
    const [pcRes, mobileRes] = await Promise.all([
      fetchPcListData(1, catValue),
      fetchMobileListData(1, catValue)
    ])

    pcList.value = pcRes.items
    pcPage.value = pcRes.page
    pcTotalPages.value = pcRes.totalPages

    mobileList.value = mobileRes.items
    mobilePage.value = mobileRes.page
    mobileTotalPages.value = mobileRes.totalPages
  } catch (error) {
    if (!error?.isAbort) {
      console.error('Failed to filter articles:', error)
    }
  } finally {
    switching.value = false
  }
}

const handlePcPageChange = async (targetPage) => {
  if (
    targetPage === pcPage.value ||
    targetPage < 1 ||
    targetPage > pcTotalPages.value
  ) return

  try {
    const pcRes = await fetchPcListData(targetPage, currentCategory.value)
    pcList.value = pcRes.items
    pcPage.value = pcRes.page
    pcTotalPages.value = pcRes.totalPages

    if (sectionRef.value && import.meta.client) {
      const top = sectionRef.value.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  } catch (error) {
    if (!error?.isAbort) {
      console.error('Failed to change PC page:', error)
    }
  }
}

const handleLoadMoreMobile = async () => {
  if (loadingMore.value || !hasMoreMobile.value) return
  loadingMore.value = true
  try {
    const nextPage = mobilePage.value + 1
    const mobileRes = await fetchMobileListData(nextPage, currentCategory.value)

    mobileList.value = [...mobileList.value, ...mobileRes.items]
    mobilePage.value = mobileRes.page
    mobileTotalPages.value = mobileRes.totalPages
  } catch (error) {
    if (!error?.isAbort) {
      console.error('Failed to load more mobile articles:', error)
    }
  } finally {
    loadingMore.value = false
  }
}

const paginationItems = computed(() => {
  const total = pcTotalPages.value
  const current = pcPage.value
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, '...', total]
  if (current >= total - 2) return [1, '...', total - 2, total - 1, total]
  return [1, '...', current - 1, current, current + 1, '...', total]
})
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

.news-cover-pc :deep(picture),
.news-cover-m :deep(picture) {
  display: block;
  width: 100%;
  height: 100%;
}

.news-cover-pc :deep(picture img),
.news-cover-m :deep(picture img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.news-cover-pc :deep(picture img) {
  transition: transform 0.5s ease;
}

.group:hover .news-cover-pc :deep(picture img) {
  transform: scale(1.05);
}
</style>
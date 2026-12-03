<template>
  <main class="min-h-screen bg-[#FAFCFE]">
    <div class="w-full px-[15px] md:px-[32px] xl:px-[64px] py-12 md:py-24 max-w-site mx-auto">
      <button
        type="button"
        @click="router.back()"
        class="mb-6 inline-flex cursor-pointer items-center gap-2 text-[20px] text-[#A9B3C6] font-bold"
      >
        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="#A9B3C6"/>
        </svg>Back
      </button>

      <div v-if="pending" class="animate-pulse">
        <div class="mb-3 h-9 w-4/5 rounded-md bg-[#E1EDFE]/70 md:h-10"></div>
        <div class="mb-8 h-4 w-56 rounded bg-[#E1EDFE]/70"></div>

        <div class="mb-8 rounded-2xl bg-[#EDF3FF] p-5 md:p-8">
          <div class="mb-5 h-6 w-28 rounded bg-[#DCE8FA]"></div>
          <div class="mb-3 h-4 w-full rounded bg-[#DCE8FA]/80"></div>
          <div class="mb-3 h-4 w-11/12 rounded bg-[#DCE8FA]/80"></div>
          <div class="mb-6 h-4 w-4/5 rounded bg-[#DCE8FA]/80"></div>
          <div class="h-10 w-40 rounded-full bg-[#DCE8FA]"></div>
        </div>

        <div v-for="n in 3" :key="'content-sk-' + n" class="mb-6">
          <div class="mb-2 h-3.5 w-full rounded bg-[#E1EDFE]/50"></div>
          <div class="h-3.5 w-11/12 rounded bg-[#E1EDFE]/50"></div>
        </div>

        <div class="mt-12">
          <div class="mb-5 h-6 w-36 rounded bg-[#E1EDFE]/70"></div>
          <div
            v-for="n in 2"
            :key="'related-sk-' + n"
            class="mb-4 flex gap-4 rounded-2xl border border-[#E9EBF1] bg-white p-4"
          >
            <div class="h-28 w-44 shrink-0 rounded-xl bg-[#E1EDFE]/60 md:w-56"></div>
            <div class="flex-1 py-1">
              <div class="mb-2 h-3 w-14 rounded bg-[#E1EDFE]/70"></div>
              <div class="mb-2 h-5 w-4/5 rounded bg-[#E1EDFE]/70"></div>
              <div class="mb-3 h-3 w-full rounded bg-[#E1EDFE]/50"></div>
              <div class="h-3 w-20 rounded bg-[#E1EDFE]/50"></div>
            </div>
          </div>
        </div>
      </div>

      <article v-else-if="article">
        <header class="mb-12">
          <h1 class="mb-3 md:mb-4 text-[32px] md:text-[40px] font-bold leading-tight text-[#111218]">
            {{ article.title }}
          </h1>

          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px] md:text-[18px]">
            <span
              v-if="article.category"
              class="text-[#6253FC] w-full md:w-auto"
            >
              {{ formatCategoryLabel(article.category) }}
            </span>
            <span v-if="article.category && article.author" class="text-[#627293] hidden md:inline-block">|</span>
            <span v-if="article.author" class="text-[#627293]">
              Author: {{ article.author }}
            </span>
            <span v-if="(article.category || article.author) && article.publish_date" class="text-[#627293]">|</span>
            <time v-if="article.publish_date" class="text-[#627293]">
              {{ formatSlashDate(article.publish_date) }}
            </time>
          </div>
        </header>

        <section
          v-if="overviewItems.length || hasReport"
          class="mb-8 md:mb-12 rounded-[12px] md:rounded-[20px] bg-[#EDF3FF] px-4 py-6 md:p-10"
          aria-label="Overview"
        >
          <h2 class="mb-6 md:mb-8 text-[24px] md:text-[32px] font-bold text-[#111218]">Overview</h2>

          <ul v-if="overviewItems.length" class="space-y-4">
            <li
              v-for="(item, index) in overviewItems"
              :key="'overview-' + index"
              class="flex items-start gap-3 text-sm leading-relaxed text-[#53627B] md:text-[15px]"
            >
              <span
                class="mt-2 h-1.5 w-1.5 md:h-2 md:w-2 shrink-0 rounded-full bg-[#6253FC]"
                aria-hidden="true"
              />
              <div class="min-w-0 flex-1" v-html="item" />
            </li>
          </ul>

          <div v-if="hasReport" class="mt-6">
            <a
              :href="reportDownloadUrl"
              :download="reportFileName"
              class="inline-flex items-center leading-none justify-center gap-2 px-4 py-2 text-[14px] font-bold bg-[linear-gradient(87.86deg,#3D5BF9_4.79%,#6253FC_100%)] text-white rounded-[80px] hover:bg-[linear-gradient(#0A2C85_100%)] transition whitespace-nowrap h-[36px] cursor-pointer"
            >
              Read The Full Report
            </a>
          </div>
        </section>

        <div
          v-if="articleContentHtml"
          class="article-content min-w-0 text-[#627293] border-b border-[#E9EBF1]"
          v-html="articleContentHtml"
        />

        <section v-if="relatedArticles.length" class="mt-12">
          <h2 class="mb-8 md:mb-12 text-[28px] md:text-[40px] font-bold text-[#111218]">Related More</h2>

          <div class="space-y-8 md:space-y-5 hidden md:block">
            <article
              v-for="item in relatedArticles"
              :key="item.id"
              class="bg-white rounded-[20px] p-5 border border-[#E9EBF1] hover:border-[#6253FC] hover:bg-[#EDF3FF] hover:shadow-[2px_3px_6px_0px_#6253FC52] transition-all duration-300 flex items-center gap-4 md:gap-[60px] group cursor-pointer"
              @click="openRelatedArticle(item)"
            >
              <div class="w-[33%] rounded-[8px] overflow-hidden bg-[#EDF3FF] shrink-0">
                <img
                  v-if="item.cover_image"
                  :src="getFileUrl(item, item.cover_image)"
                  :alt="item.title || 'Related article cover'"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div class="flex-1 flex flex-col justify-between py-2 pr-4">
                <div>
                  <span class="text-[14px] md:text-[20px] font-bold text-[#1763F5] group-hover:text-[#6253FC] capitalize block mb-3 md:mb-6">
                    {{ formatCategoryLabel(item.category) }}
                  </span>
                  <h3 class="text-[20px] md:text-[24px] font-bold text-[#111218] line-clamp-2 mb-2 md:mb-3 leading-[1.25] transition-colors">
                    {{ item.title }}
                  </h3>
                </div>

                <p class="text-[14px] md:text-[16px] text-[#627293] leading-[1.5] line-clamp-2 mb-3 md:mb-6">
                  {{ item.plainShortdesc }}
                </p>

                <time v-if="item.publish_date" class="text-[12px] md:text-[14px] text-[#A9B3C6]">
                  {{ formatLongDate(item.publish_date) }}
                </time>
              </div>
            </article>
          </div>

          <div class="block md:hidden">
            <div class="grid grid-cols-1 gap-5 mb-10">
              <NuxtLink
                v-for="(item, index) in relatedArticles"
                :key="'m-' + (item.id || index)"
                :to="getRelatedArticlePath(item)"
                class="w-full bg-white rounded-[16px] p-4 border border-[#E9EBF1] active:border-[#6253FC] transition-colors flex flex-col justify-between block"
              >
                <div>
                  <div class="w-full h-[174px] rounded-[4px] overflow-hidden mb-6 bg-[#EDF3FF]">
                    <img
                      v-if="item.cover_image"
                      :src="getFileUrl(item, item.cover_image)"
                      :alt="item.title || 'Related article cover'"
                      class="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span class="text-[14px] font-bold text-[#1763F5] capitalize block mb-3">
                    {{ formatCategoryLabel(item.category) }}
                  </span>
                  <h3 class="text-[20px] font-bold text-[#111218] line-clamp-2 mb-2 leading-[1.25]">
                    {{ item.title }}
                  </h3>
                  <p class="text-[14px] text-[#627293] leading-[1.5] line-clamp-3 mb-3">
                    {{ item.plainShortdesc }}
                  </p>
                </div>
                <time v-if="item.publish_date" class="text-[12px] text-[#A9B3C6]">
                  {{ formatLongDate(item.publish_date) }}
                </time>
              </NuxtLink>
            </div>
          </div>
        </section>
      </article>

      <div v-else class="py-24 text-center text-[#627293]">
        Article not found.
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'

const { $pb } = useNuxtApp()
const route = useRoute()
const router = useRouter()

const CATEGORY_MAP = {
  news: 'News',
  'practical-insights': 'Practical Insights',
  res: 'Research',
  research: 'Research'
}

const stripHtmlFast = (value = '') => {
  if (!value) return ''
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

const getFileUrl = (record, filename, queryParams = {}) => {
  if (!record || !filename) return ''
  return $pb.files.getURL(record, filename, queryParams)
}

const formatCategoryLabel = (category) => {
  if (!category) return 'Article'
  const raw = Array.isArray(category) ? category[0] : category
  return CATEGORY_MAP[raw] || String(raw)
}

const formatSlashDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}/${m}/${d}`
}

const formatLongDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

const getRelatedArticlePath = (item) => {
  const currentPath = route.path.endsWith('/') ? route.path.slice(0, -1) : route.path
  const parentPath = currentPath.slice(0, currentPath.lastIndexOf('/'))
  return `${parentPath}/${item.id}`
}

const openRelatedArticle = (item) => {
  router.push(getRelatedArticlePath(item))
}

const escapeFilterValue = (val) => String(val ?? '').replace(/"/g, '\\"')

const buildExcludeCurrentFilter = (currentArticleId, routeParamId) => {
  const ids = [...new Set([currentArticleId, routeParamId].filter(Boolean))]
  if (!ids.length) return ''
  return `(${ids.map((id) => `id != "${escapeFilterValue(id)}"`).join(' && ')})`
}

const fetchRelatedByFilter = async (baseFilter, perPage = 2) => {
  const res = await $pb.collection('article').getList(1, perPage, {
    sort: '-publish_date',
    filter: baseFilter
  })
  return (res.items || []).map((item) => ({
    ...item,
    plainShortdesc: stripHtmlFast(item.shortdesc)
  }))
}

const { data: detailData, pending } = await useAsyncData(
  () => `article-detail-${route.params.id}`,
  async () => {
    const articleId = route.params.id
    const currentArticle = await $pb.collection('article').getOne(articleId, {
      expand: 'contents'
    })

    if (!currentArticle?.id) {
      return { article: null, related: [] }
    }

    const excludeCurrentClause = buildExcludeCurrentFilter(currentArticle.id, articleId)
    const basePublishedClause = 'select = "published"'

    let related = []
    if (currentArticle.category) {
      const safeCat = escapeFilterValue(currentArticle.category)
      const sameCategoryFilter = [
        basePublishedClause,
        excludeCurrentClause,
        `category = "${safeCat}"`
      ]
        .filter(Boolean)
        .join(' && ')

      related = await fetchRelatedByFilter(sameCategoryFilter, 2)
    }

    if (related.length < 2) {
      const extraExcludeIds = related
        .map((r) => `id != "${escapeFilterValue(r.id)}"`)
        .join(' && ')
      const fallbackFilter = [
        basePublishedClause,
        excludeCurrentClause,
        extraExcludeIds
      ]
        .filter(Boolean)
        .join(' && ')

      const extra = await fetchRelatedByFilter(fallbackFilter, 2 - related.length)
      related = [...related, ...extra]
    }

    return {
      article: currentArticle,
      related
    }
  },
  {
    watch: [() => route.params.id]
  }
)

const article = computed(() => detailData.value?.article ?? null)
const relatedArticles = computed(() => detailData.value?.related ?? [])

const articleContentHtml = computed(() => {
  const expanded = article.value?.expand?.contents
  if (!expanded) return ''
  const rec = Array.isArray(expanded) ? expanded[0] : expanded
  return rec?.item_content || ''
})

const hasReport = computed(() => Boolean(article.value?.report))

const reportDownloadUrl = computed(() => {
  if (!article.value?.report) return ''
  return getFileUrl(article.value, article.value.report, { download: true })
})

const reportFileName = computed(() => {
  if (!article.value?.report) return 'report'
  return String(article.value.report)
})

const overviewItems = computed(() => {
  const raw = article.value?.overview || ''
  if (!raw || !String(raw).trim()) return []

  const content = String(raw).trim()

  if (!/<[a-z][\s\S]*>/i.test(content)) {
    return content
      .split(/\r?\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
  }

  const blockMatches = [...content.matchAll(/<(div|p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
  const items = blockMatches
    .map((m) => m[2]?.trim())
    .filter((html) => html && stripHtmlFast(html).length > 0)

  if (items.length > 0) return items

  const plain = stripHtmlFast(content)
  return plain ? [plain] : []
})
</script>

<style scoped>
.article-content {
  font-size: 18px;
  line-height: 150%;
  overflow-wrap: anywhere;
  color: #627293;
}

.article-content :deep(p),
.article-content :deep(div) {
  margin: 0 0 1.25rem;
}

.article-content :deep(h1),
.article-content :deep(h2),
.article-content :deep(h3) {
  margin-bottom: 2rem;
  color: #111218;
  font-weight: 700;
  line-height: 1.25;
  font-size: 32px;
  margin-top: 48px;
}

.article-content :deep(h2) {
  font-size: 1.25rem;
}

.article-content :deep(h3) {
  font-size: 1.05rem;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 0 0 1.25rem;
  padding-left: 1.5rem;
}

.article-content :deep(ul) {
  list-style: disc;
}

.article-content :deep(ol) {
  list-style: decimal;
}

.article-content :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 1.5rem auto;
  border-radius: 12px;
}

.article-content :deep(a) {
  color: #1763F5;
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media screen and (max-width: 768px) {
  .article-content {
    font-size: 14px;
  }
  .article-content :deep(h1),
  .article-content :deep(h2),
  .article-content :deep(h3) {
    font-size: 24px;
    margin-bottom: 24px;
    margin-top: 32px;
  }
}
</style>
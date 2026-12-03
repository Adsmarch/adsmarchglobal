<template>
  <main class="min-h-screen bg-[#FAFCFE]">
    <div class="w-full px-[15px] md:px-[32px] xl:px-[64px] py-12 md:py-24 max-w-site mx-auto">
      <button
        type="button"
        @click="router.back()"
        class="mb-8 md:mb-16 inline-flex cursor-pointer items-center gap-2 text-[20px] text-[#A9B3C6] font-bold"
      >
        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="currentColor" />
        </svg>
        Back
      </button>

      <div v-if="pending" class="mx-auto max-w-5xl animate-pulse">
        <div class="mx-auto mb-8 h-9 w-3/4 rounded-lg bg-[#E1EDFE]/70 md:h-11"></div>
        <div class="mb-12 h-[220px] w-full rounded-2xl bg-[#E1EDFE]/60 md:h-[460px]"></div>

        <div class="mx-auto mb-4 h-7 w-52 rounded bg-[#E1EDFE]/70"></div>
        <div class="mb-3 h-4 w-full rounded bg-[#E1EDFE]/50"></div>
        <div class="mb-3 h-4 w-11/12 rounded bg-[#E1EDFE]/50"></div>
        <div class="mb-12 h-4 w-4/5 rounded bg-[#E1EDFE]/50"></div>

        <div class="mx-auto mb-6 h-7 w-52 rounded bg-[#E1EDFE]/70"></div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div v-for="n in 4" :key="'sk-ch-' + n" class="h-48 rounded-2xl border border-[#E9EBF1] bg-white p-5">
            <div class="mb-10 h-3 w-3 rounded-full bg-[#E1EDFE]"></div>
            <div class="mb-3 h-5 w-2/3 rounded bg-[#E1EDFE]/70"></div>
            <div class="h-3 w-full rounded bg-[#E1EDFE]/50"></div>
          </div>
        </div>
      </div>

      <article v-else-if="blog" class="mx-auto">
        <header
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
          class="mb-8 md:mb-16"
        >
          <h1 class="mb-3 md:mb-12 text-center text-[32px] font-bold leading-[1.25] text-[#111218] md:text-[48px]">
            {{ blog.title }}
          </h1>

          <div
            v-if="blog.cover_image"
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 150 } }"
            class="w-full aspect-[16/9] overflow-hidden rounded-[12px] bg-[#E1EDFE] md:rounded-[20px]"
          >
            <img
              :src="getFileUrl(blog, blog.cover_image, '1920x0')"
              :alt="blog.title"
              loading="lazy"
              decoding="async"
              class=" w-full object-cover"
            />
          </div>
        </header>

        <section
          v-if="bgContentHtml || bgImageFile"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
          class="mb-8 md:mb-16"
        >
          <h2 class="mb-6 md:mb-8 text-center text-[28px] font-bold text-[#111218] md:text-[40px]">
            Background and Objective
          </h2>

          <div
            v-if="bgImageFile"
            class="flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-12 lg:gap-16 items-center"
          >
            <div class="md:col-span-6 w-full">
              <div
                class="w-full aspect-[16/9] lg:aspect-cover rounded-[12px] md:rounded-[20px] overflow-hidden bg-[#EDF3FF]"
              >
                <img
                  :src="getFileUrl(bgImageFile.record, bgImageFile.filename, '600x0')"
                  :srcset="
                    [400, 600, 1200]
                      .map(
                        (w) =>
                          `${getFileUrl(bgImageFile.record, bgImageFile.filename, `${w}x0`)} ${w}w`
                      )
                      .join(', ')
                  "
                  sizes="(min-width: 768px) 48vw, 100vw"
                  :alt="blog.title + ' - background'"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>

            <div class="md:col-span-6">
              <div
                v-if="bgContentHtml"
                class="rich-text-section text-[14px] leading-[1.5] text-[#627293] md:text-[18px]"
                v-html="bgContentHtml"
              />
            </div>
          </div>

          <div
            v-else
            class="rich-text-section text-[14px] leading-[1.5] text-[#627293] md:text-[18px]"
            v-html="bgContentHtml"
          />
        </section>

        <section v-if="challengeCards.length" class="mb-8 md:mb-16">
          <h2
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
            class="mb-6 md:mb-8 text-center text-[28px] font-bold text-[#111218] md:text-[40px]"
          >
            Project Challenges
          </h2>

          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            <div
              v-for="(card, idx) in challengeCards"
              :key="'challenge-' + idx"
              v-motion
              :initial="{ opacity: 0, y: 50 }"
              :visible="{
                opacity: 1,
                y: 0,
                transition: { duration: 800, type: 'spring', delay: 150 + idx * 100 }
              }"
              class="flex flex-col justify-between rounded-[12px] md:rounded-[20px] border border-[#E9EBF1] bg-white p-4 pb-6 md:p-[20px] md:pb-6 shadow-[2px_3px_6px_0px_#A9B3C652] md:min-h-[360px] hover:shadow-[2px_3px_6px_0px_#6253FC52] group"
            >
              <div>
                <span
                  class="mb-8 inline-block h-5 w-5 rounded-[8px] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                  :style="{ backgroundColor: DOT_COLORS[idx % DOT_COLORS.length] }"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3
                  v-if="card.title"
                  class="mb-2 text-[18px] font-bold leading-[1.5] text-[#111218] md:text-[24px]"
                >
                  {{ card.title }}
                </h3>
                <div
                  v-if="card.desc"
                  class="text-[14px] leading-[1.5] text-[#627293] md:text-[16px]"
                  v-html="card.desc"
                />
              </div>
            </div>
          </div>
        </section>

        <section v-if="blog.project_content" class="mb-8 md:mb-16">
          <h2
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
            class="mb-6 md:mb-8 text-center text-[28px] font-bold text-[#111218] md:text-[40px]"
          >
            Our Approach
          </h2>

          <div
            v-if="contentTextHtml"
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 100 } }"
            class="rich-text-section mb-6 text-[14px] leading-[1.5] text-[#627293] md:mb-8 md:text-[18px]"
            v-html="contentTextHtml"
          />

          <div
            v-if="contentImages.length"
            class="grid grid-cols-1 gap-4 md:gap-6"
            :class="contentImages.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1'"
          >
            <div
              v-for="(imgSrc, idx) in contentImages"
              :key="'content-img-' + idx"
              v-motion
              :initial="{ opacity: 0, y: 50 }"
              :visible="{
                opacity: 1,
                y: 0,
                transition: { duration: 800, type: 'spring', delay: 150 + idx * 100 }
              }"
              class="overflow-hidden rounded-[12px] bg-[#EDF3FF] md:rounded-[20px]"
            >
              <img
                :src="imgSrc"
                :alt="`${blog.title} visual ${idx + 1}`"
                class="w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section v-if="outcomesData.title || outcomesData.items.length" class="mb-8 md:mb-16">
          <h2
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
            class="mb-6 md:mb-8 text-center text-[28px] font-bold text-[#111218] md:text-[40px]"
          >
            Results
          </h2>

          <p
            v-if="outcomesData.title"
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 100 } }"
            class="mb-6 text-center text-[16px] font-bold leading-[1.5] text-[#1763F5] md:mb-8 md:text-[18px]"
            v-html="outcomesData.title"
          />

          <div
            v-if="outcomesData.items.length"
            class="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8"
          >
            <div
              v-for="(metric, idx) in outcomesData.items"
              :key="'outcome-' + idx"
              v-motion
              :initial="{ opacity: 0, y: 50 }"
              :visible="{
                opacity: 1,
                y: 0,
                transition: { duration: 800, type: 'spring', delay: 150 + idx * 100 }
              }"
              class="flex flex-col items-center justify-center rounded-[12px] bg-[#EDF3FF] px-4 py-6 text-center md:px-5 md:py-8 shadow-[2px_3px_6px_0px_#A9B3C652] md:min-h-[264px] min-h-[172px]"
            >
              <div class="mb-2 text-[32px] font-bold leading-none text-[#6253FC] md:mb-3 md:text-[64px]">
                {{ metric.value }}
              </div>
              <p
                v-if="metric.desc"
                class="break-keep text-[16px] leading-[1.25] text-[#627293] md:text-[18px] font-bold"
                v-html="metric.desc"
              />
            </div>
          </div>
        </section>
      </article>

      <div v-else class="py-24 text-center text-[#627293]">
        Case study not found.
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'

const { $pb } = useNuxtApp()
const route = useRoute()
const router = useRouter()

const DOT_COLORS = ['#1763F5', '#6253FC', '#FD855C', '#31E9FC']

const getFileUrl = (record, filename, thumb) => {
  if (!record || !filename) return ''
  return $pb.files.getURL(record, filename, thumb ? { thumb } : {})
}

const stripTags = (html = '') =>
  String(html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()

const { data: blog, pending } = await useAsyncData(
  () => `blog-case-detail-${route.params.id}`,
  async () => {
    const param = String(route.params.id || '').trim()
    if (!param) return null

    const expandFields = 'partner_logo,project_challenges,project_outcomes,project_background'

    try {
      return await $pb.collection('blogs').getOne(param, {
        expand: expandFields
      })
    } catch {
      const safeParam = param.replace(/"/g, '\\"')
      return await $pb.collection('blogs').getFirstListItem(`slug = "${safeParam}"`, {
        expand: expandFields
      })
    }
  },
  {
    watch: [() => route.params.id]
  }
)

const getExpandedRecords = (record, fieldName) => {
  const expanded = record?.expand?.[fieldName]
  if (!expanded) return []
  return Array.isArray(expanded) ? expanded : [expanded]
}

// project_background 是单关系 → project_background_module
const bgModule = computed(() => {
  const bg = blog.value?.expand?.project_background
  if (!bg) return null
  return Array.isArray(bg) ? bg[0] || null : bg
})

const bgContentHtml = computed(() => {
  const c = String(bgModule.value?.content || '').trim()
  if (c) return c
  return String(blog.value?.project_background || '').trim()
})

const bgImageFile = computed(() => {
  const img = bgModule.value?.image
  if (img) return { record: bgModule.value, filename: img }
  const cover = blog.value?.cover_image
  if (cover) return { record: blog.value, filename: cover }
  return null
})

const challengeCards = computed(() => {
  const expandedChallenges = getExpandedRecords(blog.value, 'project_challenges')
  return expandedChallenges
    .map((item) => ({
      title: stripTags(item?.title || ''),
      desc: String(item?.content ?? '').trim()
    }))
    .filter((card) => card.title || stripTags(card.desc))
})

const parsedProjectContent = computed(() => {
  const raw = blog.value?.project_content || ''
  if (!raw.trim()) return { textHtml: '', images: [] }

  const images = []
  const textHtml = raw
    .replace(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi, (_, src) => {
      if (src) images.push(src)
      return ''
    })
    .replace(/<p>\s*<\/p>/gi, '')
    .trim()

  return { textHtml, images }
})

const contentTextHtml = computed(() => parsedProjectContent.value.textHtml)
const contentImages = computed(() => parsedProjectContent.value.images)

const outcomesData = computed(() => {
  const expandedOutcomes = getExpandedRecords(blog.value, 'project_outcomes')
  const title = stripTags(blog.value?.project_outcomes_desc || '')

  if (!expandedOutcomes.length && !title) {
    return { title: '', items: [] }
  }

  const items = expandedOutcomes
    .map((rec) => {
      const rawTitle = String(rec?.title || '').trim()
      const rawContent = String(rec?.content ?? '').trim()

      if (rawContent) {
        return {
          value: stripTags(rawTitle),
          desc: rawContent
        }
      }

      const plainTitle = stripTags(rawTitle)
      const match = plainTitle.match(/^([+-]?\d[\d.,%xX+\-]*)\s*(.*)$/)
      if (match && match[2]) {
        return {
          value: match[1].trim(),
          desc: match[2].trim()
        }
      }

      return {
        value: plainTitle,
        desc: ''
      }
    })
    .filter((item) => item.value || item.desc)

  return { title, items }
})
</script>

<style scoped>
.rich-text-section :deep(p),
.rich-text-section :deep(div) {
  margin-bottom: 1rem;
}

.rich-text-section :deep(p:last-child),
.rich-text-section :deep(div:last-child) {
  margin-bottom: 0;
}

.rich-text-section :deep(ul),
.rich-text-section :deep(ol) {
  margin: 0 0 1rem;
  padding-left: 1.5rem;
}

.rich-text-section :deep(ul) {
  list-style: disc;
}

.rich-text-section :deep(ol) {
  list-style: decimal;
}

.rich-text-section :deep(a) {
  color: #1763F5;
  text-decoration: underline;
}
</style>
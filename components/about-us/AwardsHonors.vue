<template>
  <section id="awards" class="w-full bg-[#F4F3FC] py-12 md:py-20 overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <p class="font-serif uppercase tracking-[0.2em] text-[11px] md:text-[13px] text-[#6C3FF0] mb-4 md:mb-5">
        Industry Recognition
      </p>

      <h2 class="text-[32px] sm:text-[40px] md:text-[52px] font-extrabold text-[#111218] leading-[1.15] mb-10 md:mb-14">
        Selected awards and honors
      </h2>

      <!-- 奖项列表（随分类切换） -->
      <Transition name="award-switch" mode="out-in">
        <div :key="activeCategory">
          <p class="text-[15px] md:text-[17px] font-bold text-[#6C3FF0] mb-1">
            {{ activeIndex + 1 < 10 ? '0' + (activeIndex + 1) : activeIndex + 1 }} / 0{{ categoryNames.length }}
          </p>
          <h3 class="text-[22px] md:text-[28px] font-extrabold text-[#111218] mb-6 md:mb-8">{{ activeCategory }}</h3>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <button
              v-for="award in awards"
              :key="award.id || award.title"
              type="button"
              class="group bg-white rounded-[16px] p-4 md:p-5 shadow-[0_4px_20px_rgba(17,18,24,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(108,63,240,0.12)] flex flex-row md:block items-center md:items-start text-left w-full"
              @click="openModal(award)"
            >
              <!-- 图片区：手机端左侧小方图，桌面端顶部大图 -->
              <div class="w-[110px] shrink-0 mr-5 md:mr-0 md:w-full aspect-square rounded-[8px] overflow-hidden bg-[#fff] flex items-center justify-center mb-0 md:mb-6">
                <img
                  v-if="award.image"
                  :src="award.image"
                  :alt="award.title"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <!-- 文字区 -->
              <div class="flex-1 min-w-0">
                <!-- 年份 + 跳转箭头 -->
                <div class="flex items-center justify-between mb-2 md:mb-3">
                  <span class="text-[16px] md:text-[18px] font-bold text-[#6C3FF0]">{{ award.year }}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    class="shrink-0 text-[#6C3FF0] transition-colors duration-300 group-hover:text-[#1763F5]"
                  >
                    <path d="M5 13L13 5M13 5H6.5M13 5v6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>

                <!-- 奖项名称 -->
                <h3 class="text-[16px] md:text-[20px] font-bold text-[#111218] leading-[1.35]">
                  {{ award.title }}
                </h3>
                <!-- 副标题 -->
                <p class="mt-1 text-[13px] md:text-[14px] font-semibold text-[#1763F5] leading-[1.4]">{{ award.tag }}</p>
                <!-- 描述文字 -->
                <p class="mt-1 text-[13px] md:text-[14px] leading-[1.6] text-[#5A6478]">{{ award.description }}</p>
              </div>
            </button>
          </div>
        </div>
      </Transition>

      <!-- 底部分类切换条 -->
      <div class="mt-12 md:mt-16 pt-8 md:pt-10 border-t border-[#D9DCE8]">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-center">
          <button
            v-for="cat in categoryNames"
            :key="cat"
            type="button"
            class="text-left text-[15px] md:text-[17px] transition-colors duration-300"
            :class="activeCategory === cat
              ? 'text-[#6C3FF0] font-bold'
              : 'text-[#5A6478] font-normal hover:text-[#6C3FF0]'"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </div>

    <!-- 奖项图片弹窗 -->
    <Teleport to="body">
      <Transition name="award-modal">
        <div
          v-if="activeAward"
          class="fixed inset-0 z-[100] flex items-center justify-center bg-[#111218]/60 p-4"
          @click.self="closeModal"
        >
          <div class="relative w-full max-w-[760px]">
            <!-- 关闭按钮固定在面板外层，滚动时不跟随移动 -->
            <button
              type="button"
              class="absolute right-3 top-3 md:right-6 md:top-6 z-10 inline-flex items-center gap-1 h-[40px] px-5 rounded-full border border-[#E1E4EC] bg-white text-[15px] font-bold text-[#111218] transition-colors duration-300 hover:border-[#6C3FF0] hover:text-[#6C3FF0]"
              @click="closeModal"
            >
              Close
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" class="shrink-0">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
            </button>

            <div class="w-full max-h-[85vh] overflow-y-auto rounded-[20px] bg-white p-6 md:p-10">
              <img
                :src="activeAward.image"
                :alt="activeAward.title"
                decoding="async"
                class="mx-auto mt-12 md:mt-10 w-full max-h-[62vh] object-contain select-none"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const { $pb } = useNuxtApp()

// 分类名称（固定）
const categoryNames = ['Campaign Awards', 'Agency Awards', 'Brand & Event Honors', 'Finalists']

const activeCategory = ref(categoryNames[0])

const activeIndex = computed(() => categoryNames.indexOf(activeCategory.value))

const awardRecords = ref([])

const getFileUrl = (record, filename) => {
  if (!record || !filename) return ''
  return $pb.files.getURL(record, filename)
}

// 按 sort 排序（数字优先，其次字符串，相同则按创建时间）
const parseSortOrder = (val) => {
  const str = String(val ?? '').trim()
  if (!str) return Number.POSITIVE_INFINITY
  const num = Number(str)
  return Number.isNaN(num) ? str : num
}

const sortAwardRecords = (list = []) => {
  return [...list].sort((a, b) => {
    const orderA = parseSortOrder(a?.sort)
    const orderB = parseSortOrder(b?.sort)

    if (typeof orderA === 'number' && typeof orderB === 'number') {
      if (orderA !== orderB) return orderA - orderB
    } else if (orderA !== orderB) {
      return String(orderA).localeCompare(String(orderB))
    }

    const timeA = new Date(a?.created || 0).getTime()
    const timeB = new Date(b?.created || 0).getTime()
    return timeA - timeB
  })
}

// 去除富文本标签，仅保留纯文本
const stripHtml = (val) =>
  String(val || '').replace(/<[^>]+>/g, ' ').replace(/&rsquo;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()

// 当前分类展示的奖项（按 type 匹配分类名）
const awards = computed(() =>
  awardRecords.value
    .filter((r) => String(r?.type || '').trim() === activeCategory.value)
    .map((r) => ({
      id: r.id,
      year: String(r?.year || '').trim(),
      title: String(r?.title || '').trim(),
      tag: String(r?.subtitle || '').trim(),
      description: stripHtml(r?.description),
      image: getFileUrl(r, Array.isArray(r?.image) ? r.image[0] : r?.image)
    }))
)

const fetchAwards = async () => {
  try {
    const list = await $pb.collection('awards_and_honors').getFullList({
      sort: 'sort,created',
      requestKey: null
    })
    awardRecords.value = sortAwardRecords(list || [])
  } catch (error) {
    console.error('Failed to fetch awards_and_honors:', error)
  }
}

const activeAward = ref(null)

const openModal = (award) => {
  activeAward.value = award
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  activeAward.value = null
  document.body.style.overflow = ''
}

// ESC 关闭弹窗
const onKeydown = (e) => {
  if (e.key === 'Escape' && activeAward.value) closeModal()
}
onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  fetchAwards()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* 分类切换时卡片淡入淡出 */
.award-switch-enter-active,
.award-switch-leave-active {
  transition: opacity 0.25s ease;
}
.award-switch-enter-from,
.award-switch-leave-to {
  opacity: 0;
}

/* 弹窗淡入淡出 */
.award-modal-enter-active,
.award-modal-leave-active {
  transition: opacity 0.25s ease;
}
.award-modal-enter-from,
.award-modal-leave-to {
  opacity: 0;
}
</style>

<template>
  <section class="w-full bg-white py-14 md:py-20">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <!-- 顶部介绍：左标题 + 右描述（仅取 number 为 1 的记录） -->
      <div v-if="introTitle || introSubtitle" class="intro">
        <h2 v-if="introTitle" class="intro-title">{{ introTitle }}</h2>
        <p v-if="introSubtitle" class="intro-desc">{{ introSubtitle }}</p>
      </div>

      <!-- 优势卡片：按 number 顺序渲染 -->
      <div v-if="cards.length" class="benefits">
        <article
          v-for="(card, idx) in cards"
          :key="card.id || idx"
          class="benefit-card"
          :class="{ 'benefit-card-alt': idx % 2 === 1 }"
        >
          <div class="index" :class="{ 'index-alt': idx % 2 === 1 }">
            <span v-if="card.icon" v-html="card.icon"></span>
            <span>{{ card.number }}</span>
          </div>
          <h3 v-if="card.title">{{ card.title }}</h3>
          <div v-if="card.desc" class="card-rich" v-html="card.desc"></div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { $pb } = useNuxtApp()

const records = ref([])

// 反转义富文本中被转义的标签
const decodeEntities = (val = '') =>
  String(val)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&rsquo;/g, '’')
    .replace(/&amp;/g, '&')

// 去掉编辑器残留的 scoped 标记，避免与组件样式冲突
const cleanHtml = (val = '') => decodeEntities(val).replace(/\s+data-v-[a-z0-9]+=""/g, '')

// svg_icon 为被转义并包裹在 <p> 中的 svg 字符串，取出 <svg> 片段
const extractSvg = (val = '') => {
  const match = cleanHtml(val).match(/<svg[\s\S]*?<\/svg>/i)
  return match ? match[0] : ''
}

const parseNumber = (val) => {
  const num = Number(val)
  return Number.isNaN(num) ? Number.POSITIVE_INFINITY : num
}

const cards = computed(() =>
  [...records.value]
    .sort((a, b) => {
      const diff = parseNumber(a?.number) - parseNumber(b?.number)
      if (diff !== 0) return diff
      return new Date(a?.created || 0).getTime() - new Date(b?.created || 0).getTime()
    })
    .map((r) => ({
      id: r?.id,
      number: String(parseNumber(r?.number)).padStart(2, '0'),
      title: String(r?.card_title || '').trim(),
      desc: cleanHtml(r?.card_desp || '').trim(),
      icon: extractSvg(r?.svg_icon)
    }))
)

// 标题/副标题只取 number 为 1 的记录
const introRecord = computed(
  () => records.value.find((r) => parseNumber(r?.number) === 1) || records.value[0] || null
)

const introTitle = computed(() => String(introRecord.value?.title || '').trim())
const introSubtitle = computed(() => String(introRecord.value?.subtitle || '').trim())

const fetchData = async () => {
  try {
    const list = await $pb.collection('global_commerce').getFullList({
      sort: 'number,created',
      requestKey: null
    })
    records.value = list || []
  } catch (error) {
    console.error('Failed to fetch global_commerce:', error)
  }
}

onMounted(fetchData)
</script>

<style scoped>
/* 顶部介绍 */
.intro {
  display: grid;
  grid-template-columns: 100%;
  gap: 20px;
  align-items: start;
}
.intro-title {
  font-size: clamp(30px, 3.6vw, 56px);
  font-weight: 800;
  line-height: 1.07;
  letter-spacing: -0.05em;
  color: #14152c;
  margin: 0;
  text-wrap: balance;
}
.intro-desc {
  font-size: 16px;
  line-height: 1.7;
  color: #505873;
  margin: 0;
}
@media (min-width: 970px) {
  .intro {
    grid-template-columns: 47% 47%;
    justify-content: space-between;
    gap: 0;
  }
}

/* 优势卡片 */
.benefits {
  display: grid;
  grid-template-columns: 100%;
  gap: 16px;
  margin-top: 20px;
}
.benefit-card {
  padding: 22px;
  border-radius: 24px;
  background: linear-gradient(125deg, #f3f0ff, #f8f9ff);
  border: 1px solid #e6e3fa;
}
.benefit-card-alt {
  background: linear-gradient(125deg, #edf5ff, #f7f8ff);
  border-color: #dde8fb;
}
.benefit-card h3 {
  font-size: clamp(24px, 2.25vw, 31px);
  line-height: 1.15;
  letter-spacing: -0.043em;
  color: #14152c;
  margin: 18px 0 16px;
  text-wrap: balance;
}
@media (min-width: 861px) {
  .benefits {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    margin-top: 38px;
  }
  .benefit-card {
    padding: clamp(24px, 3vw, 40px);
  }
  .benefit-card h3 {
    min-height: 2.3em;
    margin-top: 25px;
  }
}

/* card_desp 富文本样式 */
.card-rich :deep(p) {
  line-height: 1.68;
  margin: 12px 0 0;
  color: #505873;
  font-size: 16px;
}
.card-rich :deep(p:first-child) {
  margin-top: 0;
}

/* 序号行 */
.index {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #5e40ec;
}
.index :deep(svg),
.index > span:first-child :deep(svg) {
  width: 48px;
  height: 48px;
  padding: 10px;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 5px 15px #3f33850b;
  display: block;
}
.index > span:first-child {
  display: inline-flex;
}
.index span:last-child {
  font: bold 42px/1 Arial;
  color: #b5a9f9;
  letter-spacing: -0.06em;
}
.index-alt {
  color: #2765ed;
}
.index-alt span:last-child {
  color: #98bbf7;
}
</style>

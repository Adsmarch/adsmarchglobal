<template>
  <section class="w-full bg-[#191936] py-14 md:py-20 text-white">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <div class="why-grid">
        <!-- 左侧标题 + 描述 -->
        <div>
          <h2 v-if="title" class="why-title">{{ title }}</h2>
          <div v-if="descHtml" class="why-rich" v-html="descHtml"></div>
        </div>

        <!-- 右侧能力清单 -->
        <div>
          <h3 v-if="capabilitiesTitle" class="why-subtitle">{{ capabilitiesTitle }}</h3>
          <div v-if="capabilitiesList" class="why-rich why-list-wrap" v-html="capabilitiesList"></div>
          <p v-if="capabilitiesDesc" class="why-desc">{{ capabilitiesDesc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { $pb } = useNuxtApp()

const record = ref(null)

const title = computed(() => String(record.value?.title || '').trim())
const descHtml = computed(() => String(record.value?.desc || '').trim())
const capabilitiesTitle = computed(() => String(record.value?.capabilities_title || '').trim())
const capabilitiesList = computed(() => String(record.value?.capabilities_list || '').trim())
const capabilitiesDesc = computed(() => String(record.value?.capabilities_desc || '').trim())

const fetchData = async () => {
  try {
    const list = await $pb.collection('why_choose_').getFullList({
      sort: 'created',
      requestKey: null
    })
    record.value = list?.[0] || null
  } catch (error) {
    console.error('Failed to fetch why_choose_:', error)
  }
}

onMounted(fetchData)
</script>

<style scoped>
.why-grid {
  display: grid;
  grid-template-columns: 100%;
  gap: 32px;
  align-items: center;
}
@media (min-width: 970px) {
  .why-grid {
    grid-template-columns: 47% 47%;
    justify-content: space-between;
    gap: 0;
  }
}

.why-title {
  font-size: clamp(30px, 3.6vw, 56px);
  font-weight: 800;
  line-height: 1.07;
  letter-spacing: -0.05em;
  color: #fff;
  margin: 0 0 18px;
}

.why-desc {
  line-height: 1.7;
  color: #d4d5ef;
  margin: 17px 0 0;
  font-size: 16px;
}

.why-subtitle {
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #bcb2ff;
  margin: 0 0 10px;
}

/* 接口富文本（desc / capabilities_list）样式还原 */
.why-rich :deep(p) {
  line-height: 1.7;
  color: #d4d5ef;
  margin: 17px 0 0;
  font-size: 16px;
}
.why-rich :deep(p:first-child) {
  margin-top: 0;
}
.why-rich :deep(ul) {
  padding: 0;
  margin: 0;
  list-style: none;
}
.why-rich :deep(li) {
  border-bottom: 1px solid #3e3e5e;
  padding: 13px 0;
  display: flex;
  align-items: baseline;
  color: #fff;
  font-size: 16px;
}
.why-rich :deep(li)::before {
  content: '✓';
  color: #b7aaff;
  padding-right: 18px;
  flex-shrink: 0;
}
</style>

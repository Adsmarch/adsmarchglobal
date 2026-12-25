<template>
  <section class="shopify-hero overflow-hidden" :class="{ 'hero-image': hasBanner }">
    <!-- 接口有图：图片铺满整屏，文字叠加在上 -->
    <template v-if="hasBanner">
      <img
        v-if="pcBannerUrl"
        :src="pcBannerUrl"
        alt="Shopify Development"
        decoding="async"
        class="hero-bg-img hidden md:block"
      />
      <img
        v-if="mobBannerUrl"
        :src="mobBannerUrl"
        alt="Shopify Development"
        decoding="async"
        class="hero-bg-img block md:hidden"
      />
    </template>

    <div class="max-w-[1440px] mx-auto md:px-[32px] xl:px-[64px] py-14 md:py-20 px-[15px] relative">
      <div class="hero-grid">
        <!-- 左侧文字 -->
        <div>
          <div class="hero-copy" v-html="leftHtml"></div>
          <a
            v-if="buttonText && buttonUrl"
            :href="buttonUrl"
            class="inline-flex items-center justify-center gap-1 rounded-[40px] bg-[#5e40ec] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#4326d3] cursor-pointer"
          >
            {{ buttonText }} <span aria-hidden="true">↗</span>
          </a>
          <button
            v-else
            type="button"
            class="inline-flex items-center justify-center gap-1 rounded-[40px] bg-[#5e40ec] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#4326d3] cursor-pointer"
            @click="open()"
          >
            {{ buttonText || 'Contact Us' }} <span aria-hidden="true">↗</span>
          </button>
        </div>

        <!-- 右侧编辑器图形（仅接口无图时显示默认图形） -->
        <div v-if="!hasBanner" class="art relative">
          <div class="art-bg"></div>
          <div class="art-bg art-bg-2"></div>

          <div class="editor relative">
            <!-- 工具栏 -->
            <div class="toolbar">
              <i></i><i></i><i></i>
              <b>Shopify / Liquid</b>
              <button
                type="button"
                :class="{ on: preview === 'desktop' }"
                aria-label="Desktop preview"
                @click="preview = 'desktop'"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M12 17v4m-6 0h12" />
                </svg>
              </button>
              <button
                type="button"
                :class="{ on: preview === 'mobile' }"
                aria-label="Mobile preview"
                @click="preview = 'mobile'"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="6" y="1" width="12" height="22" rx="2" />
                  <path d="M10 19h4" />
                </svg>
              </button>
            </div>

            <!-- 画布 -->
            <div class="canvas">
              <div class="code">
                <b>&lt;/&gt;</b>
                <i v-for="n in 9" :key="n"></i>
              </div>
              <div class="screen" :class="{ mobile: preview === 'mobile' }">
                <div></div>
                <svg viewBox="0 0 300 145" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <linearGradient id="sd-a" x2="1" y2="1">
                      <stop stop-color="#cecaff" />
                      <stop offset="1" stop-color="#769eff" />
                    </linearGradient>
                    <linearGradient id="sd-b" x2=".5" y2="1">
                      <stop stop-color="#fff" />
                      <stop offset=".53" stop-color="#a5deff" />
                      <stop offset="1" stop-color="#7372f3" />
                    </linearGradient>
                  </defs>
                  <rect width="300" height="145" fill="url(#sd-a)" />
                  <circle cx="196" cy="49" r="37" fill="#fff" opacity=".86" />
                  <path d="M0 118L76 72L115 101L175 58L300 130V145H0" fill="url(#sd-b)" />
                  <path d="M0 125L75 108L120 126L241 66L300 102V145H0" fill="#6054e8" opacity=".8" />
                  <path d="M0 140Q150 157 300 101V145H0" fill="#333caa" />
                </svg>
                <aside><i></i><i></i><i></i></aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { $pb } = useNuxtApp()
const { open } = useContactModal()
const preview = ref('desktop')

const bannerRecord = ref(null)

const pcBannerUrl = computed(() => {
  const r = bannerRecord.value
  const file = typeof r?.pc_banner === 'string' ? r.pc_banner.trim() : ''
  return file ? $pb.files.getURL(r, file) : ''
})

const mobBannerUrl = computed(() => {
  const r = bannerRecord.value
  const file = typeof r?.mob_banner === 'string' ? r.mob_banner.trim() : ''
  if (file) return $pb.files.getURL(r, file)
  return pcBannerUrl.value
})

// 接口是否有 banner 图（有则整屏铺图、文字叠加；无则显示默认渐变+编辑器图形）
const hasBanner = computed(() => Boolean(pcBannerUrl.value || mobBannerUrl.value))

// editor：banner 左侧全部文字（小标 + 标题 + 描述），为空时用默认内容
const defaultLeftHtml =
  '<p class="eyebrow">Capabilities · Shopify Development</p>' +
  '<h1>Shopify &amp;<br>Shopify Plus<br><span>Development</span></h1>' +
  '<p class="desc">We build secure, scalable Shopify stores for global brands, from custom storefronts and system integrations to multi-market setup and performance optimization.</p>'

const leftHtml = computed(() => String(bannerRecord.value?.editor || '').trim() || defaultLeftHtml)

const buttonText = computed(() => String(bannerRecord.value?.text || '').trim())

const buttonUrl = computed(() => {
  const raw = String(bannerRecord.value?.url || '').trim().replace(/`/g, '')
  if (!raw || raw === 'example text') return ''
  return raw
})

const fetchBanner = async () => {
  try {
    const list = await $pb.collection('shopify_banner').getFullList({
      sort: 'created',
      requestKey: null
    })
    bannerRecord.value = list?.[0] || null
  } catch (error) {
    console.error('Failed to fetch shopify_banner:', error)
  }
}

onMounted(fetchBanner)
</script>

<style scoped>
.shopify-hero {
  background:
    radial-gradient(ellipse at 86% 83%, #cddfff, transparent 52%),
    linear-gradient(110deg, #f6f4ff, #efecff);
}

/* 接口有图：图片铺满整屏，文字叠加在上；去掉渐变背景 */
.hero-image {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(420px, 68vh, 720px);
  background: none;
}
.hero-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
/* 有图时文字占满整行，不再限制在左栏 */
.hero-image .hero-grid {
  grid-template-columns: minmax(0, 680px);
}
.hero-image > div {
  width: 100%;
}

/* 两栏布局（≥970px 左右分栏，否则单列堆叠） */
.hero-grid {
  display: grid;
  grid-template-columns: 100%;
  gap: 32px;
}
@media (min-width: 970px) {
  .hero-grid {
    grid-template-columns: 47% 47%;
    justify-content: space-between;
    align-items: center;
    gap: 0;
  }
}

/* 接口富文本样式还原 */
.hero-copy :deep(.eyebrow),
.hero-copy :deep(p:first-child) {
  font: bold 12px monospace;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #5e40ec;
  margin: 0;
}
.hero-copy :deep(h1) {
  font-size: clamp(39px, 11.7vw, 55px);
  font-weight: 800;
  letter-spacing: -0.055em;
  line-height: 1.13;
  color: #14152c;
  margin: 18px 0;
}
.hero-copy :deep(h1 span) {
  color: #5e40ec;
}
.hero-copy :deep(.desc),
.hero-copy :deep(p:not(.eyebrow):not(:first-child)) {
  font-size: 15px;
  line-height: 1.95;
  color: #535c77;
  margin: 26px 0 32px;
  max-width: 560px;
}
@media (min-width: 590px) {
  .hero-copy :deep(h1) {
    font-size: clamp(44px, 4.55vw, 72px);
  }
  .hero-copy :deep(.desc),
  .hero-copy :deep(p:not(.eyebrow):not(:first-child)) {
    font-size: 18px;
  }
}

/* 图形区：单列时居中限宽 */
.art {
  width: 100%;
  max-width: 540px;
  margin: 20px auto 0;
  isolation: isolate;
}
@media (min-width: 970px) {
  .art {
    max-width: none;
    margin: 0;
  }
}

/* 背景装饰卡片 */
.art-bg {
  position: absolute;
  inset: 3% -2%;
  background: #b2b7ff;
  border-radius: 24px;
  transform: rotate(7deg);
  z-index: 0;
  opacity: 0.6;
}
.art-bg-2 {
  background: #ffffffbd;
  transform: rotate(4deg);
  z-index: 1;
}

/* 编辑器主体 */
.editor {
  z-index: 2;
  background: #fff;
  border-radius: 19px;
  box-shadow: 0 28px 60px #383b9f26;
  padding: 2.5%;
  transform: rotate(-2deg);
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 36px;
  padding: 0 2% 2%;
  gap: 6px;
}
.toolbar i {
  background: #c6c4e0;
  border-radius: 50%;
  width: 8px;
  height: 8px;
}
.toolbar i:first-child {
  background: #8062ff;
}
.toolbar b {
  margin-right: auto;
  margin-left: 8px;
  color: #454264;
  font: 600 12px monospace;
}
.toolbar button {
  padding: 6px 10px;
  border-radius: 7px;
  display: flex;
  color: #8586a3;
}
.toolbar button.on {
  background: #ece9ff;
  color: #5e40ec;
}
.toolbar svg {
  width: 18px;
  height: 18px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
}

.canvas {
  display: grid;
  grid-template-columns: 32% 68%;
  aspect-ratio: 1.7;
  background: #eef1fc;
  border-radius: 10px;
  overflow: hidden;
}

/* 代码区 */
.code {
  background: #222146;
  padding: 16% 10%;
}
.code b {
  font: bold clamp(16px, 2vw, 32px) monospace;
  color: #c2bbff;
}
.code i {
  display: block;
  width: 78%;
  height: 4px;
  margin: 10% 0;
  border-radius: 4px;
  background: linear-gradient(90deg, #a38aff 30%, transparent 30% 35%, #6fbfff 35%);
}
.code i:nth-child(3n) {
  width: 66%;
  margin-left: 20%;
  background: #76dfd5;
}
.code i:nth-child(4n) {
  width: 48%;
  margin-left: 10%;
  background: #efadff;
}

/* 预览屏 */
.screen {
  align-self: center;
  justify-self: center;
  background: #fff;
  width: 88%;
  padding: 4%;
  box-shadow: 0 8px 25px #31247812;
  border-radius: 8px;
  transition: 0.4s;
}
.screen > div {
  height: 6px;
  background: linear-gradient(90deg, #151439 15%, transparent 15% 62%, #dadbea 62% 100%);
  margin-bottom: 5%;
}
.screen svg {
  width: 100%;
  display: block;
  border-radius: 5px;
}
.screen aside {
  display: flex;
  gap: 5%;
  margin-top: 6%;
}
.screen aside i {
  background: #ebebfa;
  width: 30%;
  aspect-ratio: 1.9;
  border-radius: 4px;
}
.screen aside i:nth-child(2) {
  background: #dfebff;
}
.screen.mobile {
  width: 42%;
  border: 3px solid #242447;
  border-radius: 15px;
}
.screen.mobile svg {
  aspect-ratio: 0.78;
  height: auto;
}
.screen.mobile aside i {
  aspect-ratio: 1;
}
</style>

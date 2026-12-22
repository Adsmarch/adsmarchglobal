<template>
  <section class="w-full bg-gradient-to-br from-[#F6F4FD] via-[#F0EEFB] to-[#E8E9FA] overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px] py-12 md:py-20 lg:py-24">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <!-- 左侧文字区 -->
        <div class="flex flex-col items-start">
          <p class="font-serif uppercase tracking-[0.25em] text-[11px] md:text-[13px] text-[#6C3FF0] mb-6 md:mb-8">
            About AdsMarch <span class="mx-1">·</span> Who We Are
          </p>

          <h1 class="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[68px] leading-[1.08] font-extrabold text-[#111218] mb-6 md:mb-8">
            Growth,<br />
            <span class="text-[#6C3FF0]">Reengineered.</span>
          </h1>

          <p class="text-[15px] md:text-[18px] leading-[1.7] text-[#5A6478] max-w-[560px] mb-8 md:mb-10">
            AdsMarch helps apps and e-commerce brands reach new customers worldwide. Our specialists use AI to guide media buying, creative production, creator partnerships and search strategy.
          </p>

          <div class="flex flex-wrap items-center gap-4 mb-8 md:mb-12">
            <button
              type="button"
              class="inline-flex items-center gap-2 h-[48px] px-7 rounded-full bg-[#6C3FF0] text-white text-[15px] md:text-[16px] font-semibold transition-colors duration-300 hover:bg-[#5A2FE0]"
              @click="open()"
            >
              Work with us
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="shrink-0">
                <path d="M2 8h11M9.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <a
              href="#story"
              class="inline-flex items-center gap-2 h-[48px] px-7 rounded-full bg-white text-[#111218] text-[15px] md:text-[16px] font-semibold shadow-[0_4px_16px_rgba(108,63,240,0.08)] transition-all duration-300 hover:shadow-[0_6px_20px_rgba(108,63,240,0.16)]"
            >
              Our story
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" class="shrink-0">
                <path d="M7 2v9M3.5 7.5L7 11l3.5-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <a
              v-for="tag in tags"
              :key="tag.label"
              :href="tag.link"
              class="inline-flex items-center h-[38px] px-5 rounded-full bg-white text-[#111218] text-[13px] md:text-[14px] font-semibold shadow-[0_2px_10px_rgba(17,18,24,0.06)] transition-all duration-300 hover:shadow-[0_4px_14px_rgba(108,63,240,0.16)] hover:text-[#6C3FF0]"
            >
              {{ tag.label }}
            </a>
          </div>
        </div>

        <!-- 右侧轨道图形 -->
        <div class="relative w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[520px] mx-auto aspect-square">
          <!-- 外层虚线轨道 + 轨道装饰点（整体持续旋转） -->
          <div class="orbit-spin absolute inset-0">
            <svg
              class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[94%] h-[94%]"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="49.5" stroke="#C9C2EF" stroke-width="0.25" stroke-dasharray="0.9 2.6" />
            </svg>

            <!-- 轨道上的小装饰点（位于虚线上，随轨道旋转） -->
            <div class="absolute left-[3.5%] top-[57%] -translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] rounded-full bg-[#6C3FF0] ring-4 ring-[#D9CFF8]"></div>
            <div class="absolute left-[96.5%] top-[43%] -translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] rounded-full bg-[#6C3FF0] ring-4 ring-[#D9CFF8]"></div>
          </div>
          <!-- 内层实线轨道 -->
          <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58%] h-[58%] rounded-full border border-[#DDD8F6]"></div>
          <!-- 中心圆光晕 -->
          <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[48%] h-[48%] rounded-full bg-[#E4DEF9]"></div>
          <!-- 中心白色圆与 Logo -->
          <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42%] h-[42%] rounded-full bg-white shadow-[0_10px_40px_rgba(108,63,240,0.12)] flex items-center justify-center">
            <img src="/logo.png" alt="AdsMarch Global" class="w-[78%] h-auto object-contain select-none" />
          </div>

          <!-- 业务标签胶囊（点击跳转对应服务页） -->
          <NuxtLink
            v-for="item in orbitItems"
            :key="item.label"
            :to="item.link"
            class="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 h-[40px] sm:h-[44px] px-4 sm:px-5 rounded-full bg-white shadow-[0_6px_20px_rgba(17,18,24,0.10)] whitespace-nowrap text-[13px] sm:text-[15px] font-semibold text-[#111218] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(108,63,240,0.22)]"
            :style="{ left: item.left, top: item.top }"
          >
            <span class="w-[8px] h-[8px] rounded-full shrink-0" :style="{ backgroundColor: item.color }"></span>
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { open } = useContactModal()

const tags = [
  { label: 'Values', link: '#values' },
  { label: 'Awards', link: '#awards' },
  { label: 'Our team', link: '#team' }
]

const orbitItems = [
  { label: 'App Growth', color: '#6C3FF0', left: '40%', top: '7%', link: '/services/app-growth-acquisition' },
  { label: 'E-commerce', color: '#1763F5', left: '90%', top: '30%', link: '/services/ecommerce-management-growth' },
  { label: 'Creative', color: '#12B76A', left: '84%', top: '78%', link: '/services/creative-strategy-production' },
  { label: 'Creators', color: '#F79009', left: '40%', top: '93%', link: '/services/influencer-creator-marketing' },
  { label: 'SEO / GEO', color: '#F04438', left: '8%', top: '44%', link: '/services/seo-geo' }
]
</script>

<style scoped>
/* 外层虚线轨道连同装饰点整体绕中心持续旋转（包裹层为 inset-0，旋转中心即圆心，无需位移补偿） */
.orbit-spin {
  animation: orbit-spin 80s linear infinite;
}

@keyframes orbit-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 用户开启减弱动效时停止旋转 */
@media (prefers-reduced-motion: reduce) {
  .orbit-spin {
    animation: none;
  }
}
</style>

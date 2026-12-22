<template>
  <div>
    <!-- 数据统计行（图一顶部，白色背景） -->
    <section class="w-full bg-white py-12 md:py-16">
      <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 text-center">
          <div v-for="stat in stats" :key="stat.value">
            <div class="text-[32px] sm:text-[40px] md:text-[44px] font-extrabold text-[#6C3FF0] leading-[1.2] mb-2">
              {{ stat.value }}
            </div>
            <div class="text-[13px] md:text-[15px] text-[#5A6478] leading-[1.4]">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our early years 介绍 + 年份刻度（图一下部，浅紫背景） -->
    <section id="story" class="w-full bg-[#F4F3FC] py-12 md:py-20 overflow-hidden">
      <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
        <p class="font-serif font-['Helvetica Neue', Arial, sans-serif] uppercase tracking-[0.2em] text-[11px] md:text-[13px] text-[#6C3FF0] mb-4 md:mb-6">
          Our Story <span class="mx-1">·</span> 2018-2023
        </p>

        <h2 class="text-[32px] sm:text-[40px] md:text-[52px] font-extrabold text-[#111218] leading-[1.15] mb-5 md:mb-7">
          Our early years
        </h2>

        <p class="text-[15px] md:text-[18px] leading-[1.7] text-[#5A6478] max-w-[1080px] mb-8 md:mb-10">
          Our founders came from Fortune Global 500 companies and leading Chinese internet firms. From our start in Beijing, we expanded into mobile games, AI tools, short-form dramas, travel apps and consumer brands.
        </p>

        <!-- 年份行：与下方卡片列宽对齐，仅桌面端显示 -->
        <div class="hidden md:grid md:grid-cols-5 md:gap-6 mb-4">
          <span
            v-for="item in milestones"
            :key="item.year"
            class="text-[38px] font-extrabold text-[#6C3FF0] leading-[1.2]"
          >
            {{ item.year }}
          </span>
        </div>

        <!-- 时间轴横线 + 卡片 -->
        <div class="overflow-x-auto timeline-scroll -mx-[15px] px-[15px] md:mx-0 md:px-0">
          <div class="relative flex gap-2 md:gap-6 w-max md:w-full min-w-full">
            <!-- 贯穿横线 -->
            <div class="absolute left-0 right-0 top-0 h-[2px] bg-[#6C3FF0]"></div>

            <div
              v-for="item in milestones"
              :key="item.year"
              class="relative w-[220px] sm:w-[240px] md:w-auto md:flex-1 shrink-0 md:shrink pt-[14px]"
            >
              <!-- 卡片 -->
              <div class="bg-white rounded-[12px] border border-[#E9EBF1] p-5 md:p-6 min-h-[190px] md:min-h-[210px] shadow-[0_2px_10px_rgba(17,18,24,0.04)]">
                <div class="md:hidden text-[26px] font-extrabold text-[#6C3FF0] leading-[1.2] mb-3">{{ item.year }}</div>
                <h3 class="text-[16px] md:text-[18px] font-bold text-[#111218] mb-3">{{ item.title }}</h3>
                <p class="text-[13px] md:text-[14px] leading-[1.6] text-[#627293]">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const stats = [
  { value: '200+', label: 'Team members' },
  { value: '1,000+', label: 'Brands served' },
  { value: '$200M+', label: 'International ad spend managed' },
  { value: '10+ years', label: 'Team experience in global marketing' }
]

const milestones = [
  {
    year: '2019',
    title: 'The Beginning',
    description: 'Yolo Media was founded with a global perspective and a mission to connect brands with diverse markets.'
  },
  {
    year: '2021',
    title: 'DSP Launch',
    description: 'Launched our proprietary DSP, bringing greater efficiency to advertising through technology and data.'
  },
  {
    year: '2022',
    title: 'Global Expansion',
    description: 'Expanded into new international markets, deepening our local insights and ability to support brands across markets.'
  },
  {
    year: '2023',
    title: 'Stronger Partnerships',
    description: 'Built partnerships across the ecosystem, creating new opportunities for brands to reach audiences and grow.'
  },
  {
    year: '2025',
    title: 'Our Next Chapter',
    description: 'Introduced new products and services, expanding our capabilities to support clients worldwide.'
  }
]
</script>

<style scoped>
/* 移动端横向滚动但不显示滚动条 */
.timeline-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.timeline-scroll::-webkit-scrollbar {
  display: none;
}
</style>

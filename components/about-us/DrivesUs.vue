<template>
  <section id="values" class="w-full bg-white py-12 md:py-20">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <p class="font-serif uppercase tracking-[0.2em] text-[11px] md:text-[13px] text-[#6C3FF0] mb-4 md:mb-5">
        Inside AdsMarch
      </p>

      <h2 class="text-[32px] sm:text-[40px] md:text-[52px] font-extrabold text-[#111218] leading-[1.15] mb-10 md:mb-16">
        What drives us
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-12">
        <!-- Our Mission -->
        <div class="border-t-[2px] border-[#6C3FF0] pt-6 md:pt-8">
          <h3 class="text-[24px] md:text-[28px] font-extrabold text-[#111218] mb-4 md:mb-6">Our Mission</h3>
          <p class="text-[15px] md:text-[17px] leading-[1.7] text-[#5A6478]">
            To help businesses grow across markets through expert insight, AI-assisted analysis and transparent execution, with results they can measure.
          </p>
        </div>

        <!-- Our Vision -->
        <div class="border-t-[2px] border-[#6C3FF0] pt-6 md:pt-8">
          <h3 class="text-[24px] md:text-[28px] font-extrabold text-[#111218] mb-4 md:mb-6">Our Vision</h3>
          <p class="text-[15px] md:text-[17px] leading-[1.7] text-[#5A6478]">
            To redefine global growth by combining AI, technology and human expertise.
          </p>
        </div>

        <!-- Our Culture 手风琴 -->
        <div class="border-t-[2px] border-[#6C3FF0] pt-6 md:pt-8">
          <h3 class="text-[24px] md:text-[28px] font-extrabold text-[#111218] mb-2 md:mb-3">Our Culture</h3>

          <div v-for="(item, index) in cultureItems" :key="item.title">
            <!-- 分隔线 -->
            <div v-if="index > 0" class="h-px bg-[#E9EBF1]"></div>

            <button
              type="button"
              class="w-full flex items-center justify-between gap-4 py-4 text-left"
              :aria-expanded="activeIndex === index"
              @click="toggle(index)"
            >
              <span
                class="text-[16px] md:text-[18px] font-bold transition-colors duration-300"
                :class="activeIndex === index ? 'text-[#6C3FF0]' : 'text-[#111218]'"
              >
                {{ item.title }}
              </span>
              <span
                class="shrink-0 text-[20px] leading-none font-semibold transition-colors duration-300"
                :class="activeIndex === index ? 'text-[#6C3FF0]' : 'text-[#111218]'"
              >
                {{ activeIndex === index ? '−' : '+' }}
              </span>
            </button>

            <!-- 展开内容：grid 行高过渡实现平滑开合 -->
            <div
              class="grid transition-[grid-template-rows] duration-300 ease-out"
              :class="activeIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
            >
              <div class="overflow-hidden">
                <p class="text-[14px] md:text-[16px] leading-[1.7] text-[#5A6478] pb-4 md:pb-5">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const cultureItems = [
  {
    title: 'Insight Before Action',
    description: 'We look at local demand and customer behavior before choosing a channel or committing more budget.'
  },
  {
    title: 'End-to-End Growth',
    description: 'From strategy and media buying to creative and measurement, one team owns the entire growth loop.'
  },
  {
    title: 'Systems Over Shortcuts',
    description: 'We build repeatable processes and data-driven systems instead of chasing one-off wins.'
  },
  {
    title: 'Embrace Change',
    description: 'Markets and algorithms move fast. We adapt our playbooks quickly and keep learning as we scale.'
  }
]

// 默认展开第一项
const activeIndex = ref(0)

const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}
</script>

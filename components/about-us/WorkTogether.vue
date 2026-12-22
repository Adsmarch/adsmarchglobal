<template>
  <section class="w-full bg-gradient-to-r from-[#4B2FC0] via-[#6C3FF0] to-[#3B63E8] py-16 md:py-24">
    <div class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px] text-center">
      <h2 class="text-[32px] sm:text-[40px] md:text-[56px] font-extrabold text-white leading-[1.2] mb-4 md:mb-6">
        Let's work together.
      </h2>

      <p class="text-[15px] md:text-[18px] leading-[1.6] text-white/90 max-w-[720px] mx-auto mb-8 md:mb-12">
        Explore a channel or ecosystem partnership, or choose the services you need for your growth plan.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          class="inline-flex items-center gap-2 h-[52px] px-8 rounded-full bg-white text-[#111218] text-[15px] md:text-[16px] font-bold transition-all duration-300 hover:bg-[#F0EDFE] w-full sm:w-auto justify-center"
          @click="open()"
        >
          Partner with us
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="shrink-0">
            <path d="M4 12L12 4M12 4H6M12 4v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <NuxtLink
          to="/customization"
          class="inline-flex items-center gap-2 h-[52px] px-8 rounded-full border border-white/60 bg-transparent text-white text-[15px] md:text-[16px] font-bold transition-colors duration-300 hover:bg-white/10 w-full sm:w-auto justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" class="shrink-0">
            <path d="M1.5 1.5h2l2 10h9l2-7H5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="6.5" cy="15" r="1.2" fill="currentColor" />
            <circle cx="13.5" cy="15" r="1.2" fill="currentColor" />
          </svg>
          Build your growth plan
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="shrink-0">
            <path d="M2 8h11M9.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const { open } = useContactModal()
</script>

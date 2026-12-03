<template>
  <section
    v-if="jumpText"
    class="w-full bg-[#FFFFFF] py-12 md:py-24 overflow-hidden shadow-[0px_1px_2px_0px_#E9EBF1]"
  >
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] lg:px-[64px]">
      
      <div 
        class="relative w-full rounded-[12px] md:rounded-[20px] overflow-hidden shadow-[2px_3px_6px_0px_#A9B3C652]"
        v-motion
        :initial="{ opacity: 0, y: 40 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
      >
        <div class="absolute inset-0 w-full h-full z-0">
          <picture>
            <source media="(max-width: 768px)" :srcset="jumpBannerMUrl || jumpBannerPcUrl" />
            <img
              :src="jumpBannerPcUrl || jumpBannerMUrl"
              loading="lazy"
              decoding="async"
              alt="Background"
              class="w-full h-full object-cover object-center"
            />
          </picture>
          <div class="absolute inset-0 bg-[#00000066]"></div>
        </div>

        <div class="relative z-10 flex flex-col items-center justify-center text-center py-12 px-4 md:px-4 lg:p-16">
          
          <h2 
            class="text-[20px] sm:text-[24px] md:text-[32px] lg:text-[40px] font-bold text-white leading-[1.25] max-w-[313px] md:max-w-[960px] mb-8"
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, delay: 150, ease: 'easeOut' } }"
          >
            {{ jumpText }}
          </h2>
          <div
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, delay: 450, ease: 'easeOut' } }"
          >
            <button 
              @click="handleConsultation"
              class="text-[14px] xl:text-[16px] px-8 lg:px-9 py-3 lg:py-4 rounded-[80px] bg-[linear-gradient(87.86deg,#3D5BF9_4.79%,#6253FC_100%)] hover:bg-[linear-gradient(87.86deg,#0A2C85_100%)] text-white font-bold transition-all transform leading-none min-h-[40px]"
            >
              Build your Growth Plan
            </button>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
defineProps({
  jumpText: {
    type: String,
    default: ''
  },
  jumpBannerPcUrl: {
    type: String,
    default: ''
  },
  jumpBannerMUrl: {
    type: String,
    default: ''
  }
})

const router = useRouter()

const handleConsultation = () => {
  router.push('/customization')
}
</script>
<template>
  <section class="max-w-[1440px] mx-auto px-[15px] md:px-[32px] xl:px-[64px] my-16 md:my-24">
    <div 
      v-motion
      :initial="{ opacity: 0, y: 50 }"
      :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
      class="relative w-full rounded-[12px] md:rounded-[20px] overflow-hidden bg-[#1D3B68] text-white text-center px-4 py-16 md:px-16 flex flex-col items-center justify-center shadow-[2px_3px_6px_#A9B3C652]"
    >
    
      <BoosterPicture
        :sources="cartBannerSources"
        alt="Global Growth Banner"
        title="Global Growth Banner"
        critical
        class="!absolute inset-0 block !w-full !h-full pointer-events-none select-none"
      />

      <div class="relative z-10 flex flex-col items-center max-w-[1184px] mx-auto">
        <span 
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 100 } }"
          class="inline-flex items-center justify-center px-4 py-1 rounded-[80px] text-[12px] md:text-[14px] font-bold text-white bg-[#0A2C8552] shadow-[1px_2px_6px_#A9B3C652] mb-6 md:mb-8 tracking-[10%]"
        >
          Coming Soon
        </span>

        <p 
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 200 } }"
          class="text-[16px] md:text-[20px] font-bold text-white tracking-wide mb-3"
        >
          The Next Generation Of Global Growth
        </p>

        <h2 
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 300 } }"
          class="text-[32px] sm:text-[48px] md:text-[64px] font-bold text-white leading-[1.25] mb-3 tracking-[5%]"
        >
          AI + SaaS + Expert Global Growth
        </h2>

        <p 
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring', delay: 400 } }"
          class="text-[16px] md:text-[18px] text-[#A9B3C6] leading-[1.5] max-w-[960px] mb-8"
        >
          Turning Today's Project-Based Services Into A Growth System On Subscription. For A Subscription To Work, The Service Has To Be Deliverable At Scale - And That Efficiency Is Exactly What AI Carries At AdsMarch. Which Market To Enter First And When To Stop Remains A Consultant's Call. It Is The Same Division Of Labour As In The Four Steps Above, Just Built Into A Form That Can Run Long Term.
        </p>

        <div
          v-motion
          :initial="{ opacity: 0, scale: 0.9 }"
          :visible="{ opacity: 1, scale: 1, transition: { duration: 800, type: 'spring', delay: 500 } }"
        >
          <button 
            @click="open()"
            class="inline-flex items-center justify-center text-[14px] xl:text-[16px] px-5 lg:px-9 py-2 lg:py-4 rounded-[80px] bg-[linear-gradient(87.86deg,#3D5BF9_4.79%,#6253FC_100%)] hover:bg-[linear-gradient(#0A2C85_100%)] text-white font-bold transition-all transform leading-none min-h-[40px] cursor-pointer mb-8"
          >
            <span>Join The Waitlist</span>
            <span>&nbsp;&nbsp;→</span>
          </button>
        </div>

        <p 
          v-motion
          :initial="{ opacity: 0 }"
          :visible="{ opacity: 1, transition: { duration: 800, delay: 600 } }"
          class="text-[11px] text-[#A9B3C6] leading-[1.5] text-center"
        >
          Note Your Interest In The Subscription Model In The Additional Notes Field Of The Brief, And The Consultant Will Record It Separately.
        </p>

      </div>
    </div>
  </section>
</template>

<script setup>
import BoosterPicture from '#booster/components/BoosterPicture.vue'
const { open } = useContactModal()

const cartBannerSources = [
  {
    src: '/image/cart_banner.png',
    width: 1920,
    height: 1200,
    media: '(min-width: 768px)',
    sizes: {
      xs: '100vw',
      sm: '100vw',
      md: '100vw',
      lg: '100vw',
      xl: '100vw',
      xxl: '100vw'
    },
    modifiers: { fit: 'cover' }
  },
  {
    src: '/image/cart_banner_m.png',
    width: 375,
    height: 518,
    media: '(max-width: 767px)',
    sizes: {
      xs: '100vw',
      sm: '100vw',
      md: '100vw',
      lg: '100vw',
      xl: '100vw',
      xxl: '100vw'
    }
  }
]
</script>
<style scoped>
:deep(picture) {
  display: block;
  width: 100%;
  height: 100%;
}

:deep(picture img) {
  width: 100%;
  height: 100% !important;
  object-fit: cover;
  object-position: center;
}
</style>
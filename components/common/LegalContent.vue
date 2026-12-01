<template>
  <main class="min-h-screen bg-[#FAFCFE]">
    <div class="w-full px-[15px] md:px-[32px] xl:px-[64px] py-12 md:py-24 max-w-site mx-auto">
      <button
        type="button"
        @click="router.back()"
        class="mb-8 md:mb-16 inline-flex cursor-pointer items-center gap-2 text-[20px] text-[#A9B3C6] font-bold"
      >
        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="currentColor" />
        </svg>
        Back
      </button>

      <div v-if="loading" class="mx-auto animate-pulse">
        <div class="mx-auto mb-8 h-9 w-3/4 rounded-lg bg-[#E1EDFE]/70 md:h-11"></div>
        <div class="space-y-3">
          <div class="h-4 w-full rounded bg-[#E1EDFE]/50"></div>
          <div class="h-4 w-11/12 rounded bg-[#E1EDFE]/50"></div>
          <div class="h-4 w-4/5 rounded bg-[#E1EDFE]/50"></div>
          <div class="h-4 w-full rounded bg-[#E1EDFE]/50"></div>
          <div class="h-4 w-3/4 rounded bg-[#E1EDFE]/50"></div>
        </div>
      </div>

      <article v-else-if="title || content" class="mx-auto">
        <header
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 800, type: 'spring' } }"
          class="mb-8 md:mb-16"
        >
          <h1 class="text-center text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-bold text-[#111218] leading-[1.25]">
            {{ title }}
          </h1>
        </header>

        <section
          v-if="content"
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 700, delay: 100, ease: 'easeOut' } }"
        >
          <div
            class="rich-text-section text-[14px] md:text-[16px] lg:text-[18px] text-[#627293] leading-[1.5]"
            v-html="content"
          />
        </section>
      </article>

      <div v-else class="py-24 text-center text-[#627293]">
        {{ emptyText }}
      </div>
    </div>
  </main>
</template>

<script setup>
const props = defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  emptyText: {
    type: String,
    default: 'Content not found.'
  }
})

const router = useRouter()
</script>

<style scoped>
.rich-text-section :deep(h1),
.rich-text-section :deep(h2),
.rich-text-section :deep(h3),
.rich-text-section :deep(h4) {
  color: #111218;
  font-weight: bold;
  margin-top: 2rem;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.rich-text-section :deep(h1) {
  font-size: 1.5rem;
}

.rich-text-section :deep(h2) {
  font-size: 1.375rem;
}

.rich-text-section :deep(h3) {
  font-size: 1.25rem;
}

.rich-text-section :deep(p),
.rich-text-section :deep(div) {
  margin-bottom: 1rem;
}

.rich-text-section :deep(p:last-child),
.rich-text-section :deep(div:last-child) {
  margin-bottom: 0;
}

.rich-text-section :deep(ul),
.rich-text-section :deep(ol) {
  margin: 0 0 1rem;
  padding-left: 1.5rem;
}

.rich-text-section :deep(ul) {
  list-style: disc;
}

.rich-text-section :deep(ol) {
  list-style: decimal;
}

.rich-text-section :deep(li) {
  margin-bottom: 0.5rem;
}

.rich-text-section :deep(strong) {
  color: #111218;
  font-weight: bold;
}

.rich-text-section :deep(a) {
  color: #1763F5;
  text-decoration: underline;
}

.rich-text-section :deep(a:hover) {
  color: #1D5FE0;
}

.rich-text-section :deep(img) {
  border-radius: 12px;
  margin: 1rem 0;
}
</style>

<template>
  <main class="min-h-screen bg-[#F8FAFC] text-[#111218]">
    <ShopifyBanner />
    <GlobalCommerce />
    <ServiceCard />
    <WhyChoose />
    <ContactUs />

  </main>
</template>

<script setup>
import ShopifyBanner from '~/components/services/ShopifyBanner.vue'
import GlobalCommerce from '~/components/services/GlobalCommerce.vue'
import WhyChoose from '~/components/services/WhyChoose.vue'
import ServiceCard from '~/components/services/ServiceCard.vue'
import ContactUs from '~/components/services/ContactUs.vue'

useSeoMeta({
  title: 'Shopify & Shopify Plus Development | AdsMarch',
  description: 'We build secure, scalable Shopify stores for global brands, from custom storefronts and system integrations to multi-market setup and performance optimization.'
})
</script>

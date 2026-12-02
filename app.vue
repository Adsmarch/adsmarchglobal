<template>
  <div>
    <Header />
    <NuxtPage />
    <Footer />
    <ContactModal 
      :is-open="isOpen" 
      @close="close"
      @submit="handleFormSubmit"/>
      <FloatingWidget />
  </div>
</template>
<script setup>
const { $pb } = useNuxtApp()
const { isOpen, close } = useContactModal()

const handleFormSubmit = async (formData) => {
  try {
    const record = await $pb.collection('contact_us').create(formData)
    console.log('提交成功，服务器返回记录：', record)
    alert('Thank you! Your enquiry has been submitted successfully. Our expert will contact you soon.')
    close()
  } catch (error) {
    alert(`Submission failed: ${error.message || 'Unknown error'}`)
  }
}

const route = useRoute()
const requestUrl = 'https://www.adsmarchglobal.com'

const canonicalUrl = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/'
  return `${requestUrl}${path}`
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }]
})

const ogImageUrl = `${requestUrl}/adsmarch-global.png`
useSeoMeta({
  title: 'AdsMarch | AI-Powered. Expert-Led. One-Stop Global Growth',
  description: 'AdsMarch is an AI-powered, expert-led global growth partner that combines AI agents, SaaS technology, and experienced growth teams to help businesses analyze, strategize, execute, and continuously optimize their marketing efforts across international markets.',
  
  ogTitle: 'AdsMarch | AI-Powered. Expert-Led. One-Stop Global Growth',
  ogDescription: 'AdsMarch is an AI-powered, expert-led global growth partner that combines AI agents, SaaS technology, and experienced growth teams to help businesses analyze, strategize, execute, and continuously optimize their marketing efforts across international markets.',
  ogType: 'website',
  ogImage: ogImageUrl,
  ogSiteName: 'AdsMarch Global',
  
  twitterTitle: 'AdsMarch | AI-Powered. Expert-Led. One-Stop Global Growth',
  twitterDescription: 'AdsMarch is an AI-powered, expert-led global growth partner that combines AI agents, SaaS technology, and experienced growth teams to help businesses analyze, strategize, execute, and continuously optimize their marketing efforts across international markets.',
  twitterCard: 'summary_large_image',
  twitterImage: ogImageUrl
})
</script>

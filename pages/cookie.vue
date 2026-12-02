<template>
  <LegalContent
    :loading="pending"
    :title="pageData?.title || 'Cookie'"
    :content="pageData?.content || ''"
  />
</template>

<script setup>
import LegalContent from '~/components/common/LegalContent.vue'

const { $pb } = useNuxtApp()

const { data: pageData, pending } = await useAsyncData(
  'cookie',
  async () => {
    try {
      return await $pb.collection('cookie').getFirstListItem('')
    } catch {
      return null
    }
  }
)
</script>

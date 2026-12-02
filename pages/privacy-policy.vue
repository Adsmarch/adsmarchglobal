<template>
  <LegalContent
    :loading="pending"
    :title="pageData?.title || 'Privacy Policy'"
    :content="pageData?.content || ''"
  />
</template>

<script setup>
import LegalContent from '~/components/common/LegalContent.vue'

const { $pb } = useNuxtApp()

const { data: pageData, pending } = await useAsyncData(
  'privacy-policy',
  async () => {
    try {
      return await $pb.collection('privacy_policy').getFirstListItem('')
    } catch {
      return null
    }
  }
)
</script>

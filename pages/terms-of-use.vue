<template>
  <LegalContent
    :loading="pending"
    :title="pageData?.title || 'Terms of Use'"
    :content="pageData?.content || ''"
  />
</template>

<script setup>
import LegalContent from '~/components/common/LegalContent.vue'

const { $pb } = useNuxtApp()

const { data: pageData, pending } = await useAsyncData(
  'terms-of-use',
  async () => {
    try {
      return await $pb.collection('terms_of_use').getFirstListItem('')
    } catch {
      return null
    }
  }
)
</script>

<script lang="ts" setup>
import { getPostById } from '@/api/post'
import { useQuery } from '@/use/use-fetch'
import { useRoute } from 'vue-router'

const { id } = useRoute().params
const { data, isLoading } = useQuery(() => getPostById({ id: Number(id) }), {
  immediate: true,
})
</script>

<template>
  <div>
    <RouterLink to="/news">Go to News Index</RouterLink>
    <h1>News Item {{ id }}</h1>
    <p v-if="isLoading">Loading....</p>
    <div v-if="data">
      <h2>{{ data.id }}. {{ data.title }}</h2>
      <p>{{ data.body }}</p>
    </div>
  </div>
</template>

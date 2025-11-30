<script lang="ts" setup>
import { getPosts } from '@/api/post'
import { useQuery } from '@/use/use-fetch'

const { isLoading, data } = useQuery(getPosts, {
  immediate: true,
})
</script>

<template>
  <div>
    <RouterLink to="/">Go to Index</RouterLink>
    <h1>News page</h1>

    <p v-if="isLoading">Loading....</p>

    <ul v-if="data">
      <li v-for="post in data" :key="post.id">
        <RouterLink :to="`/news/${post.id}`">News Item {{ post.id }}</RouterLink>
      </li>
    </ul>
  </div>
</template>

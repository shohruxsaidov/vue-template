import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../pages/index.vue'),
    },
    {
      path: '/news',
      component: () => import('../pages/news/index.vue'),
    },
    {
      path: '/news/:id',
      component: () => import('../pages/news/[id].vue'),
    },
  ],
})

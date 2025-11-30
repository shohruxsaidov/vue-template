import { apiClient } from './api-client'
import type { Post } from './types/entities'
import type { GetPostById } from './types/models'

export const getPosts = async () => {
  const { data } = await apiClient.get<Post[]>('/posts')
  return data
}

export const getPostById = async ({ id }: GetPostById) => {
  const { data } = await apiClient.get<Post>(`/posts/${id}`)
  return data
}

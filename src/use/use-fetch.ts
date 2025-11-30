import { ref } from 'vue'

interface UseQueryOptions {
  immediate?: boolean
}

export const useQuery = <T = unknown>(fnc: () => Promise<T>, options: UseQueryOptions = {}) => {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const isLoading = ref(false)

  const fetch = async () => {
    isLoading.value = true
    error.value = null
    try {
      data.value = await fnc()
    } catch (e) {
      error.value = e as Error
      return Promise.reject(e)
    } finally {
      isLoading.value = false
    }
  }

  if (options.immediate) fetch()

  return { data, error, isLoading, fetch }
}

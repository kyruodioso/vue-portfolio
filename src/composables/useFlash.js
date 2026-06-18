import { ref } from 'vue'

const isFlashing = ref(false)

export function useFlash() {
  const triggerFlash = (callback) => {
    if (isFlashing.value) return
    isFlashing.value = true
    setTimeout(() => {
      callback?.()
      setTimeout(() => {
        isFlashing.value = false
      }, 80)
    }, 80)
  }

  return { isFlashing, triggerFlash }
}

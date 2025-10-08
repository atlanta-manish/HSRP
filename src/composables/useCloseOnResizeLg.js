import { onMounted, onBeforeUnmount } from 'vue'

export function useCloseOnResizeLg(closeFn) {
  const handleResize = () => {
    if (window.innerWidth >= 1024) {
      closeFn()
    }
  }

  onMounted(() => {
    window.addEventListener('resize', handleResize)
    handleResize()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)
  })
}

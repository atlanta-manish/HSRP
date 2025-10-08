<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="flex flex-col items-center justify-center">
      <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid mb-4"></div>
      <p class="text-lg text-white">{{ message }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "GlobalLoader",
  props: {
    message: {
      type: String,
      default: "Loading, please wait...",
    },
  },
};
</script>

<style scoped>
/* Optional custom z-index or styling here */
</style>

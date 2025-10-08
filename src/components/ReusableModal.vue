<template>
  <transition name="fade">
    <div
      v-if="show"
      class="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <div
        class="relative bg-white rounded-2xl shadow-2xl p-8 w-full animate-fade-in"
        :class="modalWidthClass"
      >
        <!-- Close Button -->
        <button
          class="absolute top-4 right-4 text-gray-400 hover:text-black transition"
          @click="$emit('close')"
          aria-label="Close"
          title="Close"
        >
          <slot name="close-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </slot>
        </button>
        <!-- Header -->
        <div v-if="title" class="text-xl font-bold mb-4 text-blue-800">
          {{ title }}
        </div>
        <!-- Main Content -->
        <div>
          <slot />
        </div>
        <!-- Footer (optional) -->
        <div v-if="$slots.footer" class="flex justify-end mt-6">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "ReusableModal",
  props: {
    show: { type: Boolean, required: true },
    title: { type: String, default: "" },
    size: { type: String, default: "lg" }, // 'sm', 'md', 'lg', 'xl', 'full'
  },
  computed: {
    modalWidthClass() {
      switch (this.size) {
        case "sm":
          return "max-w-sm";
        case "md":
          return "max-w-md";
        case "lg":
          return "max-w-lg";
        case "xl":
          return "max-w-3xl";
        case "full":
          return "max-w-[95vw]";
        default:
          return "max-w-lg";
      }
    },
  },
};
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(40px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.4s cubic-bezier(0.4, 0, 0.2, 1) both;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>

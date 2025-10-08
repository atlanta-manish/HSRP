<template>
  <transition
    enter-active-class="transition-transform duration-300"
    enter-from-class="translate-x-full"
    enter-to-class="translate-x-0"
    leave-active-class="transition-transform duration-300"
    leave-from-class="translate-x-0"
    leave-to-class="translate-x-full"
  >
    <div
      v-if="isOpen"
      class="fixed xl:hidden top-0 right-0 w-1/3 h-full bg-gray-800 opacity-95 text-white z-50 p-6 flex flex-col"
    >
      <div class="">
        <XMarkIcon
          class="h-6 w-6 ml-auto rounded-md cursor-pointer hover:text-red-400"
          @click="$emit('close')"
        />
      </div>
      <slot />
    </div>
  </transition>
</template>

<script setup>
import { XMarkIcon } from "@heroicons/vue/24/solid";

// Props
defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
});

// Emits
defineEmits(["close"]);
</script>

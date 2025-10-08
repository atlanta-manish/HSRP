<template>
  <div
    class="bg-white rounded-xl border border-gray-100 overflow-hidden"
    :class="[widthClass, customClass]"
  >
    <div v-if="title" class="px-8 pt-8 pb-4 border-b border-gray-100">
      <h2 class="text-3xl font-extrabold text-gray-800 tracking-tight">
        {{ title }}
      </h2>
    </div>

    <div
      v-if="$slots.head"
      class="px-8 flex justify-end items-center py-5 border-b border-gray-100 bg-gray-50/50"
      style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
    >
      <slot name="head" />
    </div>

    <div class="px-8 py-8">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "CommonCard",
  props: {
    title: {
      type: String,
      default: "",
    },
    widthClass: {
      type: String,
      default: "max-w-7xl mx-auto", // <-- Default width
    },
    customClass: {
      type: String,
      default: "",
    },
  },
};
</script>

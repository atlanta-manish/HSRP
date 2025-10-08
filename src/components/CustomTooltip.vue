<template>
  <div
    class="relative inline-block focus:outline-none"
    @mouseenter="showTooltip"
    @mouseleave="hideTooltip"
    @focus="showTooltip"
    @blur="hideTooltip"
    tabindex="0"
  >
    <slot />
    <!-- Trigger -->

    <transition name="fade">
      <div
        v-if="visible"
        :class="[
          'absolute z-50 w-auto min-w-max max-w-xs px-4 py-2 text-sm font-medium rounded-md shadow-lg pointer-events-none break-words',
          variantClasses,
          positionClasses,
        ]"
        role="tooltip"
      >
        <slot name="tooltip" />
        <!-- Arrow -->
        <span
          :class="[
            'absolute w-3 h-3 rotate-45',
            arrowColorClass,
            arrowPositionClasses,
          ]"
        ></span>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  position: {
    type: String,
    default: "top",
    validator: (val) => ["top", "right", "bottom", "left"].includes(val),
  },
  variant: {
    type: String,
    default: "light",
    validator: (val) =>
      ["light", "primary", "secondary", "outline", "custom"].includes(val),
  },
  customBgClass: {
    type: String,
    default: "",
  },
});

const visible = ref(false);

function showTooltip() {
  visible.value = true;
}
function hideTooltip() {
  visible.value = false;
}

// Tooltip background and text color based on variant
const variantClasses = computed(() => {
  if (props.variant === "custom") return props.customBgClass;

  switch (props.variant) {
    case "primary":
      return "bg-blue-600 text-white";
    case "secondary":
      return "bg-purple-600 text-white";
    case "outline":
      return "bg-white text-gray-900 border border-gray-300";
    case "light":
    default:
      return "bg-gray-100 text-gray-900";
  }
});

// Arrow background to match the tooltip
const arrowColorClass = computed(() => {
  if (props.variant === "custom") return props.customBgClass;
  switch (props.variant) {
    case "primary":
      return "bg-blue-600";
    case "secondary":
      return "bg-purple-600";
    case "outline":
      return "bg-white border border-gray-300";
    case "light":
    default:
      return "bg-gray-100";
  }
});

// Tooltip position classes
const positionClasses = computed(() => {
  switch (props.position) {
    case "top":
      return "bottom-full left-1/2 transform -translate-x-1/2 mb-3";
    case "right":
      return "left-full top-1/2 transform -translate-y-1/2 ml-3";
    case "bottom":
      return "top-full left-1/2 transform -translate-x-1/2 mt-3";
    case "left":
      return "right-full top-1/2 transform -translate-y-1/2 mr-3";
    default:
      return "";
  }
});

// Arrow position
const arrowPositionClasses = computed(() => {
  switch (props.position) {
    case "top":
      return "bottom-[-6px] left-1/2 transform -translate-x-1/2";
    case "right":
      return "left-[-6px] top-1/2 transform -translate-y-1/2";
    case "bottom":
      return "top-[-6px] left-1/2 transform -translate-x-1/2";
    case "left":
      return "right-[-6px] top-1/2 transform -translate-y-1/2";
    default:
      return "";
  }
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

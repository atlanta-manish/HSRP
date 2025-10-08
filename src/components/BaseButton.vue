<template>
    <component
      :is="tag"
      :to="to"
      :type="isButton ? 'button' : undefined"
      :class="buttonClass"
      :disabled="disabled && isButton"
    >
      <slot name="icon" />
      <span><slot /></span>
    </component>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  
  const props = defineProps({
    to: {
      type: [String, Object],
      default: null,
    },
    variant: {
      type: String,
      default: 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
    },
    size: {
      type: String,
      default: 'md', // 'sm' | 'md' | 'lg'
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  })
  
  const tag = computed(() => (props.to ? 'router-link' : 'button'))
  const isButton = computed(() => !props.to)
  
  const buttonClass = computed(() => {
    return [
     'w-fit inline-flex items-center justify-center font-semibold rounded-md transition duration-300',

      {
        // Variants
        'bg-blue-600 text-white hover:bg-blue-700': props.variant === 'primary',
        'bg-purple-600 text-white hover:bg-purple-700': props.variant === 'secondary',
        'border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50': props.variant === 'outline',
        'bg-gray-200 text-gray-700 hover:bg-gray-300': props.variant === 'gray',
        'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-emerald-700 text-white': props.variant === 'green',
   
        // Sizes
        'px-4 py-2 text-sm': props.size === 'sm',
        'px-6 py-2 text-base': props.size === 'md',
        'px-8 py-2 text-lg': props.size === 'lg',
  
        // Disabled
        'opacity-50 cursor-not-allowed pointer-events-none': props.disabled,
      },
    ]
  })
  </script>
 
<template>
  <div>
    <label :for="id" class="block font-medium text-gray-700 mb-1">{{ label }}</label>
    <textarea
      :id="id"
      :rows="rows"
      :placeholder="placeholder"
      :required="required"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 resize-none"
    />
  </div>
</template>

<script setup>
defineProps({
  id: String,
  label: String,
  modelValue: String,
  placeholder: String,
  required: Boolean,
  rows: {
    type: Number,
    default: 5,
  },
})

defineEmits(['update:modelValue'])
</script>

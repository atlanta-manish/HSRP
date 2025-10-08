<template>
  <div>
    <label :for="id" class="block font-medium text-gray-700 mb-1">{{ label }}</label>
    <select
      :id="id"
      :value="modelValue"
      :required="required"
      @change="$emit('update:modelValue', $event.target.value)"
      class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option v-for="(name, key) in options" :key="key" :value="key">{{ name }}</option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  id: String,
  label: String,
  modelValue: [String, Number],
  placeholder: String,
  options: {
    type: Object,
    required: true,
  },
  required: Boolean,
})

defineEmits(['update:modelValue'])
</script>

<template>
    <div class="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
      <div class="text-gray-500 text-sm">{{ title }}</div>
      <div class="mt-2 text-3xl font-bold" :class="color">{{ value || 0 }}</div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      title: String,
      value: [Number, String],
      color: String,
    },
  };
  </script>
  
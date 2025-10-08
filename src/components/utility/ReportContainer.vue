<template>
    <table class="w-full text-sm text-left text-gray-700 border border-gray-200">
      <thead class="bg-gray-100 text-gray-800 uppercase">
        <tr>
          <th
            v-for="(key, label) in columns"
            :key="label"
            class="px-4 py-2 border-b"
          >
            {{ label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(report, index) in reports"
          :key="index"
          class="hover:bg-gray-50 transition"
        >
          <td
            v-for="(key, label) in columns"
            :key="label"
            class="px-4 py-2 border-b"
          >
            {{ report[key] || '-' }}
          </td>
        </tr>
        <tr v-if="reports.length === 0">
          <td
            :colspan="Object.keys(columns).length"
            class="px-4 py-4 text-center text-gray-500"
          >
            No data available.
          </td>
        </tr>
      </tbody>
    </table>
  </template>
  
  <script>
  export default {
    props: {
      reports: {
        type: Array,
        default: () => [],
      },
      columns: {
        type: Object,
      },
    },
  };
  </script>
  
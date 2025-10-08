<template>
  <div class="overflow-x-auto rounded-lg shadow-sm">
    <table class="min-w-full table-auto border border-gray-300 text-sm">
      <!-- Table Head -->
      <thead class="bg-blue-50">
        <tr>
          <th
            v-for="(header, index) in headers"
            :key="index"
            class="px-4 py-2 border font-semibold text-sm text-left"
          >
            {{ header }}
          </th>
        </tr>
      </thead>

      <!-- Table Body -->
      <tbody>
        <!-- Rows with scoped slot -->
        <template v-if="rows.length > 0">
          <tr v-for="(row, index) in rows" :key="row.id || index">
            <slot name="row" :row="row" :index="index" />
          </tr>
        </template>

        <!-- Empty State -->
        <tr v-else>
          <td :colspan="headers.length" class="text-center text-gray-500 py-6">
            No records found.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  headers: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    default: () => [],
  },
});
</script>

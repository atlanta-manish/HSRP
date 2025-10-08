<!-- components/Pagination.vue -->
<template>
    <nav v-if="lastPage > 1" class="flex items-center justify-center space-x-2 mt-6">
      <button
        @click="$emit('change-page', currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-3 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
        aria-label="Previous page"
      >
        Previous
      </button>
  
      <button
        v-for="page in pagesToShow"
        :key="page"
        @click="$emit('change-page', page)"
        :class="[
          'px-3 py-1 rounded',
          page === currentPage ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
        ]"
        :aria-current="page === currentPage ? 'page' : null"
      >
        {{ page }}
      </button>
  
      <button
        @click="$emit('change-page', currentPage + 1)"
        :disabled="currentPage === lastPage"
        class="px-3 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
        aria-label="Next page"
      >
        Next
      </button>
    </nav>
  </template>
  
  <script>
  export default {
    name: 'Pagination',
    props: {
      currentPage: {
        type: Number,
        required: true,
      },
      lastPage: {
        type: Number,
        required: true,
      },
      maxPagesToShow: {
        type: Number,
        default: 7,
      },
    },
    computed: {
      pagesToShow() {
        const pages = [];
        const half = Math.floor(this.maxPagesToShow / 2);
        let start = Math.max(1, this.currentPage - half);
        let end = Math.min(this.lastPage, this.currentPage + half);
  
        // Adjust start and end if near the edges
        if (this.currentPage <= half) {
          end = Math.min(this.lastPage, this.maxPagesToShow);
        }
        if (this.currentPage + half >= this.lastPage) {
          start = Math.max(1, this.lastPage - this.maxPagesToShow + 1);
        }
  
        for (let i = start; i <= end; i++) {
          pages.push(i);
        }
        return pages;
      },
    },
  };
  </script>
  
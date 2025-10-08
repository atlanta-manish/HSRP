<template>
    <div class="min-h-screen flex flex-col bg-gray-100">
      <!-- Admin Navbar -->
      <SupportHeader />
  
      <!-- Main Content Wrapper -->
      <main class="flex-1 p-4 md:p-6 lg:p-8">
        <slot></slot> 
      </main>
    </div>
  </template>
  
  <script setup>
 
import SupportHeader from '@/components/headers/SupportHeader.vue';
  </script>
  
  <style scoped>
  /* Layout styles */
  </style>
  
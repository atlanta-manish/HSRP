<template>
    <div class="min-h-screen flex flex-col bg-gray-100">
        <!-- Admin Navbar -->
        <Header />

        <!-- Main Content Wrapper -->
        <!-- <main class="flex-1 p-4 md:p-6 lg:p-8"> -->
        <main class="flex-1">
        <slot></slot>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import Footer from '@/components/Footer.vue';
import Header from '@/components/headers/Header.vue';


</script>

<style scoped>
/* Layout styles */
</style>
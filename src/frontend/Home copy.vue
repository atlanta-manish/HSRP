<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue';
import DefaultLayout from '@/layout/DefaultLayout.vue';
// below commented code is to console environment for development purpose it should be development
// import.meta.env.MODE   
// import.meta.env.VITE_CUSTOM_ENV_VAR  

// console.log('Running in:', import.meta.env.MODE); 
// console.log('NODE_ENV:', process.env.NODE_ENV);   
</script>

<template>
  <DefaultLayout>
  <!-- <section class="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 to-green-100 "> -->
    <section class="min-h-screen flex flex-col bg-gray-50">
    <div class="max-w-6xl mt-10 mx-auto px-6 py-12 text-center">
      <!-- Hero Section -->
      <h1 class="text-4xl sm:text-5xl font-bold text-blue-700 mb-4">Welcome to the HSRP Portal</h1>
      <p class="text-lg text-gray-600 mb-8">
        Book appointments, track your status, and manage your High Security Registration Plate with ease.
      </p>
      <div class="flex justify-center gap-4 mb-12 flex-wrap">

        <BaseButton size="md" to="/book-hsrp">
          Book HSRP
        </BaseButton>

        <BaseButton variant="outline" size="md" to="/track-order">
          Track Order
        </BaseButton>

      </div>

      <section class="relative py-20 bg-gradient-to-br from-blue-100 via-indigo to-green-100 overflow-hidden">
        <div
          class="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full opacity-20 blur-3xl">
        </div>
        <div
          class="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-r from-green-300 to-teal-500 rounded-full opacity-20 blur-3xl">
        </div>

        <div class="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 class="text-4xl sm:text-5xl font-extrabold text-blue-900 mb-14">Our Services</h2>

          <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div
              class="rounded-2xl shadow-xl p-6 text-left bg-gradient-to-br from-indigo-500 via-violate-100 to-blue-300 text-white hover:scale-[1.02] transition transform duration-300">
              <h3 class="text-xl font-semibold mb-2">HSRP with Color Sticker</h3>
              <p class="text-sm opacity-90">Book HSRP along with the mandatory color-coded sticker indicating fuel type.</p>
            </div>
            <div
              class="rounded-2xl shadow-xl p-6 text-left bg-gradient-to-br from-green-400 via-teal-500 to-cyan-500 text-white hover:scale-[1.02] transition transform duration-300">
              <h3 class="text-xl font-semibold mb-2">Only Color Sticker</h3>
              <p class="text-sm opacity-90">Apply for only the color sticker if you already have an HSRP.</p>
            </div>
            <div
              class="rounded-2xl shadow-xl p-6 text-left bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 text-white hover:scale-[1.02] transition transform duration-300">
              <h3 class="text-xl font-semibold mb-2">HSRP Replacement / Transfer</h3>
              <p class="text-sm opacity-90">Replace lost or damaged plates, or transfer due to ownership changes.</p>
            </div>
            <div
              class="rounded-2xl shadow-xl p-6 text-left bg-gradient-to-br from-blue-400 via-emerald-500 to-green-400 text-white hover:scale-[1.02] transition transform duration-300">
              <h3 class="text-xl font-semibold mb-2">HSRP for Electric Vehicles</h3>
              <p class="text-sm opacity-90">Install green-coded HSRPs specifically for electric vehicles.</p>
            </div>
            <div
              class="rounded-2xl shadow-xl p-6 text-left bg-gradient-to-br from-orange-400 via-yellow-500 to-amber-500 text-white hover:scale-[1.02] transition transform duration-300">
              <h3 class="text-xl font-semibold mb-2">HSRP for Tractor & Trailer</h3>
              <p class="text-sm opacity-90">Specialized HSRP registration for agricultural vehicles.</p>
            </div>
            <div
              class="rounded-2xl shadow-xl p-6 text-left bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-500 text-white hover:scale-[1.02] transition transform duration-300">
              <h3 class="text-xl font-semibold mb-2">Number Plate Registration</h3>
              <p class="text-sm opacity-90">Register your number plate to stay compliant with transport regulations.</p>
            </div>
          </div>
        </div>
      </section>


    </div>


    <!-- Support / Resources -->
    <div class="bg-gradient-to-r from-blue-100 to-green-100 py-10">
      <div class="max-w-6xl mx-auto px-6">
        <h2 class="text-3xl font-bold text-gray-900 text-center mb-12">Resources &amp; Support</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- FAQs Card -->
          <div class="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100/30">
            <div class="flex items-center mb-4">
              <div class="bg-blue-100 rounded-full p-3 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-700">FAQs</h3>
            </div>
            <p class="text-gray-600 mb-6">Have questions? Check our FAQs for quick answers to common inquiries.</p>
            
            <BaseButton size="sm" to="/faq" class="w-full flex justify-center items-center">
              View FAQs
            </BaseButton>
          </div>

          <!-- Reprint Receipt Card -->
          <div class="bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-green-100/30">
            <div class="flex items-center mb-4">
              <div class="bg-gray-100 rounded-full p-3 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-700">Reprint Receipt</h3>
            </div>
            <p class="text-gray-600 mb-6">Lost your receipt? Easily reprint it anytime with just a few clicks.</p>
            
            <BaseButton to="/reprint-receipt" size="sm" class="w-full flex justify-center items-center">
              Reprint Now
            </BaseButton>
          </div>

          <!-- Government Notifications Card -->
          <div class="bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-purple-100/30">
            <div class="flex items-center mb-4">
              <div class="bg-gray-100 rounded-full p-3 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800">Govt. Notifications</h3>
            </div>
            <p class="text-gray-600 mb-6">Stay updated with the latest official government notifications and policy changes.</p>
            
            <BaseButton to="/notifications" size="sm" class="w-full flex justify-center items-center">
              View Updates
            </BaseButton>
          </div>
          
        </div>
      </div>
    </div>
  </section>
</DefaultLayout>
</template>


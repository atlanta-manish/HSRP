<template>
  <DefaultLayout>
    <!-- <section class="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 to-green-100 "> -->
    <section class="min-h-screen flex flex-col bg-gray-50">
      <div class="max-w-6xl mt-10 mx-auto px-6 py-12 text-center">
        <!-- Hero Section -->
        <h1 class="text-4xl sm:text-5xl font-bold text-gray-700 mb-4">Welcome to the HSRP Portal</h1>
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

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 max-w-6xl mx-auto">
              <!-- Card 1 -->
              <div
                class="rounded-xl shadow-lg p-5 bg-gradient-to-tr from-indigo-600 via-purple-600 to-blue-600 text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
                <h3 class="text-lg font-semibold mb-2">HSRP with Color Sticker</h3>
                <p class="text-sm opacity-90 mb-4">Book HSRP along with the mandatory color-coded sticker indicating
                  fuel type.</p>
                <a href="/book-hsrp"
                  class="inline-block bg-white text-indigo-700 font-semibold text-sm px-5 py-2 rounded-md shadow hover:bg-indigo-100 transition-colors duration-200">
                  Book HSRP
                </a>
              </div>

              <!-- Card 2 -->
              <div
                class="rounded-xl shadow-lg p-5 bg-gradient-to-tr from-green-500 via-teal-500 to-cyan-500 text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
                <h3 class="text-lg font-semibold mb-2">Only Color Sticker</h3>
                <p class="text-sm opacity-90 mb-4">Apply for only the color sticker if you already have an HSRP.</p>
                <a href="/book-hsrp"
                  class="inline-block bg-white text-green-700 font-semibold text-sm px-5 py-2 rounded-md shadow hover:bg-teal-100 transition-colors duration-200">
                  Book Color Sticker
                </a>
              </div>

              <!-- Card 3 -->
              <div
                class="rounded-xl shadow-lg p-5 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-400 text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
                <h3 class="text-lg font-semibold mb-2">HSRP Replacement</h3>
                <p class="text-sm opacity-90 mb-4">Replace lost or damaged plates, or transfer due to ownership changes.
                </p>
                <a href="/book-hsrp"
                  class="inline-block bg-white text-pink-600 font-semibold text-sm px-5 py-2 rounded-md shadow hover:bg-pink-100 transition-colors duration-200">
                  HSRP Replacement
                </a>
              </div>

              <!-- Card 4 -->
              <div
                class="rounded-xl shadow-lg p-5 bg-gradient-to-tr from-blue-500 via-emerald-500 to-green-500 text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
                <h3 class="text-lg font-semibold mb-2">HSRP for Electric Vehicles</h3>
                <p class="text-sm opacity-90 mb-4">Install green-coded HSRPs specifically for electric vehicles.</p>
                <a href="/book-hsrp"
                  class="inline-block bg-white text-green-700 font-semibold text-sm px-5 py-2 rounded-md shadow hover:bg-green-100 transition-colors duration-200">
                  Book EVM HSRP
                </a>
              </div>

              <!-- Card 5 -->
              <div
                class="rounded-xl shadow-lg p-5 bg-gradient-to-tr from-orange-400 via-yellow-400 to-amber-400 text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
                <h3 class="text-lg font-semibold mb-2">HSRP for Tractor & Trailer</h3>
                <p class="text-sm opacity-90 mb-4">Specialized HSRP registration for agricultural vehicles.</p>
                <a href="/book-hsrp"
                  class="inline-block bg-white text-yellow-700 font-semibold text-sm px-5 py-2 rounded-md shadow hover:bg-amber-100 transition-colors duration-200">
                  Book HSRP for Heavy Vehicles
                </a>
              </div>

              <!-- Card 6 -->
              <div
                class="rounded-xl shadow-lg p-5 bg-gradient-to-tr from-sky-500 via-blue-500 to-indigo-600 text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
                <h3 class="text-lg font-semibold mb-2">Number Plate Registration</h3>
                <p class="text-sm opacity-90 mb-4">Register your number plate to stay compliant with transport
                  regulations.</p>
                <a href="/book-hsrp"
                  class="inline-block bg-white text-blue-700 font-semibold text-sm px-5 py-2 rounded-md shadow hover:bg-sky-100 transition-colors duration-200">
                  Book Number Plate
                </a>
              </div>
            </div>

          </div>
        </section>


      </div>


      <!-- Support / Resources -->
      <div class="bg-gradient-to-r from-blue-50 to-green-50 py-10">
        <div class="max-w-6xl mx-auto px-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <!-- Reprint Receipt Card -->
            <div
              class="bg-white rounded-xl border border-green-100 shadow-sm p-6 hover:shadow-md transition-all duration-200">
              <div class="flex items-center mb-3">
                <div class="bg-green-50 rounded-full p-2 mr-3">
                  <!-- Icon -->
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                </div>
                <h3 class="text-base font-semibold text-gray-800">Reprint Receipt</h3>
              </div>
              <p class="text-gray-600 text-sm mb-5">Lost your receipt? Easily reprint it anytime with just a few clicks.
              </p>
              <BaseButton to="/reprint-receipt" size="sm"
                class="w-full bg-green-500 text-white rounded-md py-2 px-4 font-medium hover:bg-green-600 transition">
                Reprint Now
              </BaseButton>
            </div>

            <!-- FAQs Card -->
            <div
              class="bg-white rounded-xl border border-blue-100 shadow-sm p-6 hover:shadow-md transition-all duration-200">
              <div class="flex items-center mb-3">
                <div class="bg-blue-50 rounded-full p-2 mr-3">
                  <!-- Icon -->
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 class="text-base font-semibold text-gray-800">FAQs</h3>
              </div>
              <p class="text-gray-600 text-sm mb-5">Have questions? Check our FAQs for quick answers to common
                inquiries.</p>
              <BaseButton to="/faq" size="sm"
                class="w-full bg-blue-500 text-white rounded-md py-2 px-4 font-medium hover:bg-blue-600 transition">
                View FAQs
              </BaseButton>
            </div>

            <!-- Government Notifications Card -->
            <div
              class="bg-white rounded-xl border border-purple-100 shadow-sm p-6 hover:shadow-md transition-all duration-200">
              <div class="flex items-center mb-3">
                <div class="bg-purple-50 rounded-full p-2 mr-3">
                  <!-- Icon -->
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-600" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <h3 class="text-base font-semibold text-gray-800">Govt. Notifications</h3>
              </div>
              <p class="text-gray-600 text-sm mb-5">Stay updated with the latest official government notifications and
                policy changes.</p>
              <BaseButton to="/notifications" size="sm"
                class="w-full bg-purple-500 text-white rounded-md py-2 px-4 font-medium hover:bg-purple-600 transition">
                View Updates
              </BaseButton>
            </div>

          </div>
        </div>
      </div>

    </section>
  </DefaultLayout>
</template>

<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue';
import DefaultLayout from '@/layout/DefaultLayout.vue';
// below commented code is to console environment for development purpose it should be development
// import.meta.env.MODE   
// import.meta.env.VITE_CUSTOM_ENV_VAR  

// console.log('Running in:', import.meta.env.MODE); 
// console.log('NODE_ENV:', process.env.NODE_ENV);   
</script>

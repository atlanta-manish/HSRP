<template>
  <DefaultLayout>
    <section class="max-w-2xl mx-auto mt-12 rounded-2xl px-6 py-10 bg-white prose mt-6 mb-10 p-10 mb-3">
      <h1 class="text-3xl font-extrabold text-gray-700 mb-4 text-center">Refund Policy</h1>
      <p class="text-gray-700 text-lg mb-6 text-center">
        We value your satisfaction and strive to provide a transparent refund process for HSRP bookings.
      </p>
      <div class="p-6 rounded-xl mb-4">
        <h2 class="font-bold text-gray-700 text-lg mb-2">HSRP Booking Refund Guidelines:</h2>
        <ul class="list-disc ml-6 text-gray-800 space-y-2">
          <li>
            Refunds can be requested <span class="font-semibold text-gray-700">within 1 hour</span> of submitting a booking order for HSRP.
          </li>
          <li>
            After 1 hour from the order submission, <span class="font-semibold text-gray-600">refunds will not be provided</span>.
          </li>
          <li>
            To initiate a refund within the eligible window, please use the “Cancel Order” option in your account dashboard or contact our support team promptly.
          </li>
        </ul>
      </div>
      <p class="text-gray-600 text-sm text-center">
        For further queries or assistance regarding refunds, please contact our support team at <br />
        <a @click.prevent="$router.push('/contact')" href="/contact" class="text-gray-600 underline cursor-pointer">Contact</a>.
      </p>
    </section>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '@/layout/DefaultLayout.vue';
</script>


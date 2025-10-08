<template>
  <DefaultLayout>
    <div class="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto space-y-10">

        <!-- Page Header -->
        <section class="bg-gray-50 rounded-2xl shadow-sm p-8 text-center">
          <div class="flex justify-center mb-4">
            <svg class="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-gray-700 mb-2">Secure Transactions</h1>
          <p class="text-gray-600 max-w-xl mx-auto text-base">
            Learn how to protect yourself from modern online frauds. Our curated safety guide covers phishing, spoofing, and secure practices.
          </p>
        </section>

        <!-- Introduction -->
        <section class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div class="flex items-start">
            <div class="flex-shrink-0 bg-gray-200 p-2 rounded-md">
              <svg class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-4 text-gray-700 text-sm leading-relaxed">
              <p>
                Online safety starts with awareness. This guide will help you recognize threats and take action before becoming a victim. Being informed is your best defense.
              </p>
            </div>
          </div>
        </section>

        <!-- Phishing -->
        <section class="bg-white rounded-2xl shadow-sm hover:shadow-md transition">
          <header class="bg-gray-200 p-4 flex items-center">
            <svg class="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 9v2m0 4h.01M5 19h14c1.104 0 2-1.12 1.5-2.22L13.5 4.22c-.5-1.1-2.5-1.1-3 0L3.5 16.78C3 17.88 3.896 19 5 19z" />
            </svg>
            <h2 class="text-lg font-semibold text-gray-700">Understanding Phishing</h2>
          </header>
          <div class="p-6 text-sm text-gray-700 space-y-4">
            <p>
              Phishing is a form of fraud where attackers impersonate trusted entities via emails, messages, or websites to trick you into revealing personal information.
            </p>
            <div class="bg-gray-50 border-l-4 border-gray-300 p-4 rounded">
              <p class="text-gray-600 text-sm">
                <strong class="text-gray-700">Note:</strong> Never respond to emails that ask for passwords, OTPs, or banking details. Always verify the sender and URL.
              </p>
            </div>
          </div>
        </section>

        <!-- Spoofing -->
        <section class="bg-white rounded-2xl shadow-sm hover:shadow-md transition">
          <header class="bg-gray-200 p-4 flex items-center">
            <svg class="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <h2 class="text-lg font-semibold text-gray-700">What is Spoofing?</h2>
          </header>
          <div class="p-6 text-sm text-gray-700 space-y-4">
            <p>
              Spoofing occurs when someone forges information like emails or caller IDs to trick you into trusting a fake identity.
            </p>
            <div class="bg-gray-50 border-l-4 border-gray-300 p-4 rounded">
              <p class="text-gray-600 text-sm">
                <strong class="text-gray-700">Warning:</strong> Always verify unexpected job offers, calls, or emails from unknown senders — especially if they seem urgent.
              </p>
            </div>
          </div>
        </section>

        <!-- Safety Tips -->
        <section class="bg-white rounded-2xl shadow-sm hover:shadow-md transition">
          <header class="bg-gray-200 p-4">
            <h2 class="text-lg font-semibold text-gray-700">Top 4 Security Practices</h2>
          </header>
          <div class="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
            <div class="flex items-start">
              <div class="flex-shrink-0 bg-gray-200 p-1 rounded">
                <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="ml-3">Use trusted websites with HTTPS encryption.</p>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 bg-gray-200 p-1 rounded">
                <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="ml-3">Avoid clicking unknown email or SMS links.</p>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 bg-gray-200 p-1 rounded">
                <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="ml-3">Keep your device and software updated.</p>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 bg-gray-200 p-1 rounded">
                <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="ml-3">Use strong, unique passwords for each account.</p>
            </div>
          </div>
        </section>

        <!-- Contact Support -->
        <div class="text-center text-sm text-gray-500 pt-6 border-t border-gray-200">
          <p>If you suspect any fraudulent activity, contact our support team immediately.</p>
          <button
            class="mt-3 inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-gray-500 hover:bg-gray-600"
            @click="$router.push('/contact')">
            Contact Support
            <svg class="ml-2 -mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  </DefaultLayout>
</template>



<script>
import DefaultLayout from '@/layout/DefaultLayout.vue';

export default {
  name: 'SecureTransaction',
  components: {
    DefaultLayout
  }
};
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Animation for cards */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .grid-cols-1 {
    grid-template-columns: 1fr;
  }
}
</style>

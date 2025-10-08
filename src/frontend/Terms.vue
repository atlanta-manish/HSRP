<template>
  <DefaultLayout>
    <div class="max-w-3xl mx-auto px-6 py-10 bg-white prose mt-6 mb-10 rounded-2xl">
  <h1 class="text-4xl font-bold text-gray-700 mb-6 text-center">Terms & Conditions</h1>
  <p class="mb-6 text-gray-700">
    Welcome to Atlanta Systems. By accessing and using our HSRP (High-Security Registration Plate) services, you agree to the following terms:
  </p>

  <ol class="space-y-5 text-gray-700">
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Disclaimer</h2>
      <p>
        Atlanta Systems processes and delivers HSRP plates to authorized vehicle dealers. Plate fitment is the dealer’s responsibility as per regulations.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Website Usage</h2>
      <p>
        You may view, download, or print website content for personal or business use. Republishing, selling, or exploiting content without permission is prohibited.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Acceptable Use</h2>
      <p>
        Do not use the website in ways that harm, disrupt, or compromise its security or accessibility. Unlawful or malicious activities are strictly forbidden.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Account Registration</h2>
      <p>
        Some services require registration. Keep your account details secure and report unauthorized use immediately.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Login Credentials</h2>
      <p>
        Use accurate login information. You are responsible for all actions under your account.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Account Suspension</h2>
      <p>
        We may suspend or cancel accounts without notice if terms are violated.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">User Content</h2>
      <p>
        Content you submit may be used by Atlanta Systems to provide services. Do not upload unlawful or inappropriate material.
      </p>
    </li>
    <li>
      <h2 class="text-xl font-semibold text-gray-600 mb-1">Representations</h2>
      <p>
        You ensure your submitted content is lawful and does not violate others’ rights. Harmful, offensive, or misleading content is not allowed.
      </p>
    </li>
  </ol>

  <div class="mt-8 text-gray-500 text-sm text-center">
    <strong>Note:</strong> Terms are subject to periodic updates. Please review regularly for changes.
  </div>
</div>

  </DefaultLayout>
</template>

<script>
import DefaultLayout from '@/layout/DefaultLayout.vue';

export default {
  name: 'Terms',
  components: {
    DefaultLayout
  }
};
</script>

<style scoped>
.prose {
  color: #374151;
}
</style>

<template>
  <div id="receipt-content"
    class="relative max-w-3xl mx-auto p-10 bg-white text-gray-800 print:shadow-none print:border-none"
    style="background-image: url(''); background-repeat: no-repeat; background-position: center; background-size: 60%;">

    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <img src="/src/assets/images/logo.jpg" alt="Company Logo" class="h-16" />
      <div class="text-right text-sm">
        <p><strong>DATE:</strong> {{ formatDate(receipt?.updated_at) }}</p>
        <p class="text-gray-700"><strong>ORDER ID:</strong> {{ receipt?.order_id }}</p>
      </div>
    </div>
    <div v-if="!error" class="text-green-600 mb-4 text-center font-semibold">
       Congratulation! Your order has been placed successfully. &#x1F389;
    </div>

    <!-- Title -->
    <h2 class="text-xl font-bold text-center mb-4 border-b pb-2">
      High Security Registration Plate (HSRP) Payment Receipt
    </h2>

    <!-- Error Display -->
    <div v-if="error" class="text-red-600 mb-4 text-center font-semibold">
      {{ errorMessage }}
    </div>


    <!-- Receipt Details -->
    <table v-if="receipt" class="w-full text-sm border border-gray-300 mb-6">
      <tbody>
        <tr class="border-b">
          <td class="p-2 font-bold w-1/3">Name</td>
          <td class="p-2">{{ $capitalize(receipt.name) }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">EMAIL</td>
          <td class="p-2">{{ receipt.email }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">PHONE</td>
          <td class="p-2">{{ receipt.phone }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">ADDRESS</td>
          <td class="p-2 ">{{ $capitalize(receipt.address) }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">DELIVERY MODE</td>
          <td class="p-2">{{ receipt.delivery_mode }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">BASE CHARGE</td>
          <td class="p-2">₹{{ receipt.base_charge }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">DELIVERY MODE</td>
          <td class="p-2">₹{{ receipt.delivery_charge }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">GST</td>
          <td class="p-2">₹{{ receipt.gst }}</td>
        </tr>
        <tr class="border-b font-bold">
          <td class="p-2">TOTAL AMT.</td>
          <td class="p-2">₹{{ receipt.total_charge }}</td>
        </tr>
        <tr class="border-b">
          <td class="p-2 font-bold">DELIVERY SLOT</td>
          <td class="p-2">{{ formatDate(receipt.date) }} at {{ receipt.slot_time }}</td>
        </tr>
        <tr>
          <td class="p-2 font-bold">PAYMENT STATUS</td>
          <td class="p-2">
            <span :class="[
              'inline-block px-3 py-1 rounded-full text-sm font-semibold',
              receipt.status === 'paid'
                ? 'bg-green-100 text-green-700 border border-green-400'
                : 'bg-red-100 text-red-700 border border-red-400'
            ]">
              {{ $capitalize(receipt.status) }}
            </span>
          </td>

        </tr>
      </tbody>
      <!-- Branding Footer -->
      <div class="mt-2 mb-2 text-xs text-gray-500 text-center print:text-gray-400">
        For any queries, contact us at <a href="mailto:support@example.com"
          class="underline text-blue-500">support@atlantasys.com</a>
      </div>

    </table>

    <!-- Footer Note -->
    <p class="text-xs text-gray-600 text-center">
      This receipt is generated electronically and is valid without a signature.
    </p>

   
    <div class="mt-6 text-center print:hidden">
      <button @click="downloadReceipt" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Download PDF
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance, defineProps, defineEmits } from 'vue'
const { appContext } = getCurrentInstance()
const apiBase = appContext.config.globalProperties.$apiBase
import html2pdf from 'html2pdf.js'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})
const emit = defineEmits(['submitSuccess'])


// Refs
const receipt = ref(null)
const error = ref(false)
const errorMessage = ref('')

// Fetch receipt details
const fetchReceipt = async () => {
  try {
    const res = await fetch(`${apiBase}/hsrp-receipt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hsrp_request_id: props.data?.hsrp_request_id })
    })
    const result = await res.json()

    if (!result.status) throw new Error(result.message || 'Unable to fetch receipt')
    receipt.value = result.data
  } catch (err) {
    error.value = true
    errorMessage.value = err.message
  }
}

// Format date
const formatDate = (dateStr) => {
  if (!dateStr) return '--'
  const options = { day: '2-digit', month: 'long', year: 'numeric' }
  return new Date(dateStr).toLocaleDateString('en-IN', options)
}

// Download as PDF
const downloadReceipt = () => {
  const element = document.getElementById('receipt-content')
  html2pdf().from(element).set({
    margin: 0.5,
    filename: 'hsrp_receipt.pdf',
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  }).save()
}

onMounted(fetchReceipt)
</script>

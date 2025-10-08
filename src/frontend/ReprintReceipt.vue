<template>
  <DefaultLayout>
    <div v-if="!receipt"
      class="flex flex-col bg-white items-center justify-center min-h-[300px]  backdrop-blur-sm  p-8 mx-auto max-w-md mt-16 mb-16 rounded-2xl">
      <div class="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
        <DocumentDuplicateIcon class="h-8 w-8 text-gray-600" />
      </div>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">Reprint Receipt</h2>
      <p class="text-gray-500 mb-6 text-center">Enter your Order ID to view and reprint your receipt.</p>
      <form class="w-full flex flex-col gap-5" @submit.prevent="handleReprintReceipt">
        <div class="group relative">
          <input type="text" placeholder="Order ID"
            class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg transition-all bg-white/50 hover:bg-white" />
          <div
            class="absolute inset-y-0 left-3 flex items-center pointer-events-none opacity-50 group-focus-within:text-blue-600">
            <HashtagIcon class="h-5 w-5 mr-2" />
          </div>
        </div>
        <div class="flex items-center gap-2">
          <div class="relative flex-grow">
            <input type="text"
              class="w-full pl-10 pr-4 py-3 border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 text-lg transition-all font-mono"
              :value="randomOrderId" readonly />
            <div class="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <LockClosedIcon class="h-5 w-5 text-gray-500" />
            </div>
          </div>
          <button type="button" @click="regenerateCode"
            class="p-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-600 transition-all hover:rotate-180 duration-300 shadow-sm"
            title="Regenerate Code">
            <ArrowPathIcon class="h-5 w-5 text-gray-600" />
          </button>
        </div>
        <div class="group relative">
          <input type="text" placeholder="Enter Correct captcha code"
            class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg transition-all bg-white/50 hover:bg-white" />
          <div
            class="absolute inset-y-0 left-3 flex items-center pointer-events-none opacity-50 group-focus-within:text-blue-600">
            <KeyIcon class="h-5 w-5 mr-2" />
          </div>
        </div>
        <button type="submit"
          class="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3.5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg">
          Reprint Receipt
        </button>
      </form>
    </div>

    <div id="receipt-content"  v-if="receipt"
      class="relative m-20 max-w-3xl mx-auto p-10   text-gray-800 print:shadow-none print:border-none"
      style="background-image: url(''); background-repeat: no-repeat; background-position: center; background-size: 60%;">

      <!-- Header -->
   

      <div class="flex items-center justify-between mb-8">
        <img src="/src/assets/images/logo.jpg" alt="Company Logo" class="h-16" />
        <div class="text-right text-sm">
          <p><strong>DATE:</strong> {{ formatDate(receipt?.updated_at) }}</p>
          <p class="text-gray-700"><strong>ORDER ID:</strong> {{ receipt?.order_id }}</p>
        </div>
      </div>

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
      <p class="text-xs text-gray-600 text-center">
        This receipt is generated electronically and is valid without a signature.
      </p>


      <div class="mt-6 text-center print:hidden" id="download-button">
        <button @click="downloadReceipt" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Download PDF
        </button>
      </div>
    </div>

  </DefaultLayout>
</template>

<script>
import DefaultLayout from '@/layout/DefaultLayout.vue';
import Toastify from 'toastify-js';
import "toastify-js/src/toastify.css";
import html2pdf from 'html2pdf.js'
import { ArrowPathIcon, DocumentDuplicateIcon, HashtagIcon, LockClosedIcon, KeyIcon } from '@heroicons/vue/24/outline';


export default {
  name: 'ReprintReceipt',
  components: {
    DefaultLayout,
    ArrowPathIcon,
    DocumentDuplicateIcon,
    HashtagIcon,
    LockClosedIcon,
    KeyIcon
  },
  data() {
    return {
      randomOrderId: Math.floor(1000 + Math.random() * 9000).toString(),
      receipt: null,
    }
  },
  methods: {
    handleReprintReceipt() {
      const insertedValue = this.$el.querySelector('input[placeholder="Enter Correct captcha code"]')?.value?.trim();
      if (insertedValue !== this.randomOrderId) {
        console.log('Inserted value:', insertedValue);
        console.log('Expected value:', this.randomOrderId);
        Toastify({
          text: "Please enter correct captcha code. Please try again.",
          duration: 3000,
          gravity: "top",
          position: "right",
          backgroundColor: "#ef4444",
        }).showToast();
        return;
      }

      const orderId = this.$el.querySelector('input[placeholder="Order ID"]')?.value?.trim();
      if (!orderId) {
        Toastify({
          text: "Please enter a valid Order ID.",
          duration: 3000,
          gravity: "top",
          position: "right",
          backgroundColor: "#ef4444",
        }).showToast();
        return;
      }
      fetch(`${this.$apiBase}/hsrp-receipt-regenerate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId })
      })
        .then(res => {
          if (!res.ok) throw new Error('Receipt not found!');
          return res.json();
        })
        .then(data => {
          if (data && data.status && data.data) {
            this.receipt = data.data;
          } else {
            throw new Error(data.message || 'Receipt not found!');
          }
        })
        .catch(() => {
          Toastify({
            text: "Could not fetch receipt. Please check your Order ID.",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#ef4444",
          }).showToast();
        });

    },
    formatDate(dateStr) {
      if (!dateStr) return '--'
      const options = { day: '2-digit', month: 'long', year: 'numeric' }
      return new Date(dateStr).toLocaleDateString('en-IN', options)
    },
    regenerateCode() {
      this.randomOrderId = Math.floor(1000 + Math.random() * 9000).toString();
    },
    downloadReceipt() {
      const element = document.getElementById('receipt-content');
      const downloadButton = document.getElementById('download-button');
      if (downloadButton) downloadButton.style.display = 'none';
      html2pdf().from(element).set({
        margin: 0.5,
        filename: 'hsrp_receipt.pdf',
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      }).save().then(() => {
        if (downloadButton) downloadButton.style.display = '';
      }).catch(() => {
        if (downloadButton) downloadButton.style.display = '';
      });
    }

  },

};
</script>

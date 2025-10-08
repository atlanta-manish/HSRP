<template>
    <div id="qrOverlay" class="fixed  w-4/5 bg-white bg-opacity-95 z-50 flex flex-col items-center shadow-lg p-6">
      <img :src="qrUrl" alt="QR Code" class="h-3/5 object-contain mb-6" />
      <button @click="closeQr" id="closeQr"
        class="absolute top-[6px] right-3 bg-transparent border-none text-[26px] font-bold cursor-pointer text-gray-800 transition-colors duration-200 hover:text-red-500">
        ×
      </button>
      <div class="w-full flex flex-col items-center space-y-2">
        <p class="text-base font-medium text-gray-700">Upload Image Proof for UPI or Offline Payment</p>
        <form class="w-full max-w-xs" @submit.prevent="submitProof">
          <input type="file" @change="fileInput = $event.target.files[0]"
            class="block w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="number" v-model="amount" placeholder="Enter Amount" class="block w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-5" />
          <button type="submit"
            class="mt-3 w-full bg-blue-600 text-white text-sm font-semibold rounded-md px-3 py-2 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Upload
          </button>
        </form>
  
  
      </div>
    </div>
  </template>
  
  <script>
  import { ref, getCurrentInstance } from 'vue';
  import { useFetchData } from '@/composables/useFetchData';
  
  
  
  export default {
    props: {
      paymentMethod: {
        type: String,
        required: true
      }
    },
    emits: ['closeQr'],
    data() {
      return {
        fileInput: null,
        amount: null,
        qrUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/QR_code_for_mobile_English_Wikipedia.svg/800px-QR_code_for_mobile_English_Wikipedia.svg.png',
        apiBase: ''
      };
    },
    mounted() {
      const { appContext } = getCurrentInstance();
      this.apiBase = appContext.config.globalProperties.$apiBase;
    },
    methods: {
      closeQr() {
        this.$emit('closeQr');
      },
      async submitProof(event) {
        event.preventDefault();
  
        console.log(this.fileInput, 'fileInput');
  
        if (!this.fileInput) {
          this.$toast.error("Please select a file");
          return;
        }
        if(this.amount <=0 || this.amount == null){
          this.$toast.error("Please enter a valid amount");
          return;
        }
  
        const file = this.fileInput;
        const formData = new FormData();
        formData.append('file', file);
        formData.append('method', this.paymentMethod);
        formData.append('amount', this.amount);
  
  
        try {
          const { data, fetchData } = useFetchData(`${this.apiBase}/oem/oem-verify-later`);
          await fetchData({ body: formData });
  
          if (data.value.status) {
            this.$toast.success("Your request has been submitted");
            this.closeQr();
          }
        } catch (error) {
          console.error('Upload failed:', error);
          this.$toast.error("Your request failed to submit");
          this.closeQr();
        }
      }
    }
  };
  </script>
  
  
  <style scoped>
  #qrOverlay {
    height: 550px;
    margin: 0 auto;
    left: 10%;
    top: 1%;
  
  }
  
  #closeQr {
    top: 6px;
    font-size: 2rem;
  }
  </style>
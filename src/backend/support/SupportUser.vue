<template>
  <SupportLayout>
    <GlobalLoader v-if="isLoading" message="Loading dashboard..." />


    <div class="container mx-auto px-4 mt-12">
  <div class="max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-2xl border border-blue-100 p-8">
    <h2 class="text-3xl font-extrabold mb-7 text-center text-blue-800 tracking-tight">Find User Order</h2>
    <form @submit.prevent="searchUser" class="space-y-6">
      <div>
        <label for="identifier" class="block text-base font-semibold text-blue-900 mb-2">
          Phone Number or Email
        </label>
        <input
          id="identifier"
          v-model="userIdentifier"
          type="text"
          inputmode="email"
          autocomplete="off"
          placeholder="Enter phone or email"
          class="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-lg transition"
        />
      </div>
      <div class="flex justify-center">
        <BaseButton size="lg" variant="primary" type="submit" class="w-full md:w-2/3 lg:w-1/2 shadow-lg text-lg py-3 rounded-xl">
          <i class="fas fa-search mr-2"></i>Search
        </BaseButton>
      </div>
    </form>
    <transition name="fade">
      <div
        v-if="message"
        class="mt-6 text-center text-green-600 font-semibold text-base bg-green-50 py-2 px-4 rounded-lg shadow"
      >
        {{ message }}
      </div>
    </transition>
  </div>
</div>

    <div v-if="user && user.name"
  class="max-w-md mx-auto mt-12 bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-3xl shadow-xl p-8 border border-blue-100 overflow-hidden">
  <div class="flex items-center gap-6 mb-6 relative">
    <div class="absolute -top-12 -left-12 w-32 h-32 bg-blue-400 opacity-10 rounded-full"></div>
    <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
      {{ user.name.charAt(0).toUpperCase() }}
    </div>
    <div class="flex flex-col">
      <h2 class="text-2xl font-extrabold text-gray-800 tracking-tight">{{ user.name }}</h2>
      <div class="flex items-center gap-2 mt-1">
        <span class="text-sm text-white font-medium capitalize px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-sm">
          {{ user.role }}
        </span>
        <span class="text-xs font-medium text-gray-500">ID: {{ user.user_code }}</span>
      </div>
    </div>
  </div>
  
  <div class="space-y-5 bg-white p-6 rounded-2xl shadow-inner">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
        <i class="fas fa-envelope"></i>
      </div>
      <div class="flex flex-col">
        <span class="text-xs font-semibold text-gray-500">Email Address</span>
        <span class="text-gray-800 font-medium truncate">{{ user.email }}</span>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
        <i class="fas fa-phone"></i>
      </div>
      <div class="flex flex-col">
        <span class="text-xs font-semibold text-gray-500">Phone Number</span>
        <span class="text-gray-800 font-medium">{{ user.phone }}</span>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
        <i class="fas fa-clock"></i>
      </div>
      <div class="flex flex-col">
        <span class="text-xs font-semibold text-gray-500">Account Created</span>
        <span class="text-gray-800 font-medium">{{ new Date(user.created_at).toLocaleDateString() }}</span>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
        <i class="fas fa-shield-alt"></i>
      </div>
      <div class="flex flex-col">
        <span class="text-xs font-semibold text-gray-500">Status</span>
        <span class="text-gray-800 font-medium capitalize">{{ user.status }}</span>
      </div>
    </div>
  </div>

  <div class="mt-8">
    <BaseButton @click="resendEmail" size="lg" variant="primary" class="w-full shadow-lg py-3 rounded-xl">
      <i class="fas fa-paper-plane mr-2"></i> Send Password Reset Email
    </BaseButton>
  </div>
</div>



  </SupportLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData.js';
import SupportLayout from '@/layout/SupportLayout.vue';
import BaseButton from '@/components/BaseButton.vue';
import Toastify from 'toastify-js';
import "toastify-js/src/toastify.css";




export default {
  components: {
    SupportLayout, BaseButton
  },
  name: 'SupportUser',
  data() {
    return {
      userIdentifier: '',
      user: {},
      message: '',
      isLoading: true,
      authorized: false,
    };
  },
  async created() {
    const { data, message, isLoading, authorized, fetchData, formatDate } = useFetchData(`${this.$apiBase}/support/dashboard`);

    // Trigger the data fetching
    await fetchData();

    this.user = data.value;
    this.message = message.value;
    this.isLoading = isLoading.value;
    this.authorized = authorized.value;

    if (!this.authorized) {
      this.$auth.logout();
    }
  },
  methods: {
    async resendEmail() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/support/resend-email`);
      await fetchData({
        method: 'POST',
        body: {
          phone: this.user.phone,
          email: this.user.email,
        },
      });
      if (data.value && data.value.status) {
         this.$toast.success("Email resent successfully!");
      }else{
        this.$toast.error("Failed to resend email.");
      }
    },

    formatDate(dateStr) {
      return new Date(dateStr).toLocaleString();
    },
    async searchUser() {
      const { data, message, isLoading, authorized, fetchData } = useFetchData(`${this.$apiBase}/support/user`);
      this.isLoading = true;
      try {
        await fetchData({
          method: 'POST',
          body: {
            userIdentifier: this.userIdentifier,
          },
        });

        if(!data.value){
          this.$toast.error("User not found.");
          return;
        }

        this.user = data.value.data;
        this.message = message.value;
        this.authorized = authorized.value;
       
        if (!this.authorized) {
          this.$auth.logout();
        }
      } catch (error) {
        
        Toastify({
          text: "Failed to fetch user data. Please try again.",
          duration: 3000,
          close: true,
          gravity: "top",
          position: "center",
          backgroundColor: "#ef4444",
        }).showToast();
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>
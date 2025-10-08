<template>
  <component :is="layoutComponent">
    <div class="min-h-screen flex items-center justify-center">
      <div class="w-full max-w-3xl bg-white rounded-lg shadow-lg">
        <!-- Header with avatar and basic info -->
        <div
          class="flex flex-col items-center bg-gray-200 p-8 rounded-t-lg rouded-r-lg shadow"
        >
          <div class="relative">
            <img
              v-if="profile.avatarUrl"
              :src="profile.avatarUrl"
              alt="Avatar"
              class="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover"
            />
            <div
              v-else
              class="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center text-4xl font-bold text-yellow-700 border-4 border-white shadow-lg"
            >
              {{ profile.name?.charAt(0).toUpperCase() || "?" }}
            </div>
            <!-- Status badge -->
            <span
              :class="
                profile.status === 'active'
                  ? 'absolute bottom-2 right-2 bg-green-500 border-2 border-white w-6 h-6 rounded-full flex items-center justify-center shadow'
                  : 'absolute bottom-2 right-2 bg-red-400 border-2 border-white w-6 h-6 rounded-full flex items-center justify-center shadow'
              "
              title="Status"
            >
              <svg
                v-if="profile.status === 'active'"
                class="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="3"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <svg
                v-else
                class="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="3"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </span>
          </div>
          <h2 class="mt-5 text-2xl font-extrabold text-black tracking-wide">
            {{ profile.name }}
          </h2>
          <!-- <p class="text-sm text-black mt-1 flex  items-center gap-1">
            <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 12a4 4 0 01-8 0 4 4 0 018 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14v7m0 0H8m4 0h4" />
            </svg>
            {{ profile.email }}
          </p> -->
          <!-- <p class="text-sm text-black flex items-center gap-1">
            <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5h2l3.6 7.59-1.35 2.44A1 1 0 008 18h8a1 1 0 00.95-.68l3.24-8.07A1 1 0 0019 8H7.42" />
            </svg>
            {{ profile.phone }}
          </p> -->
          <!-- <span :class="profile.status === 'active'
            ? 'mt-3 inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full shadow'
            : 'mt-3 inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full shadow'">
            {{ profile.status }}
          </span> -->
        </div>
        <!-- Details section -->
        <div class="p-8 space-y-8">
          <!-- Account Details -->
          <div>
            <h3
              class="text-lg font-bold text-gray-700 mb-4 border-b pb-2 flex items-center gap-2"
            >
              <svg
                class="w-5 h-5 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.797.607 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Account Details
            </h3>
            <div
              class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700"
            >
              <Detail label="User Code" :value="profile.user_code" />
              <Detail label="Phone" :value="profile.phone" />
              <Detail label="Email" :value="profile.email" />
              <Detail
                label="Member Since"
                :value="$formatDate(profile.created_at)"
              />
            </div>
          </div>
          <!-- Business Details -->
          <div>
            <h3
              class="text-lg font-bold text-gray-700 mb-4 border-b pb-2 flex items-center gap-2"
            >
              <svg
                class="w-5 h-5 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20 21V7a2 2 0 00-2-2h-4V3a1 1 0 00-1-1h-2a1 1 0 00-1 1v2H6a2 2 0 00-2 2v14"
                />
              </svg>
              Business Details
            </h3>
            <div
              class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700"
            >
              <Detail label="Company" :value="profile.company || '-'" />
              <Detail label="Established" :value="profile.estd || '-'" />
              <Detail label="Address" :value="profile.address || '-'" />
              <Detail label="Landmark" :value="profile.landmark || '-'" />
              <Detail
                label="Business Type"
                :value="profile.business_type || '-'"
              />
              <Detail label="Employees" :value="profile.employee_no || '-'" />
              <Detail label="GSTIN" :value="profile.gstin || '-'" />
              <Detail label="Owner" :value="profile.owner || '-'" />
              <Detail
                label="Alternate Phone"
                :value="profile.alt_phone || '-'"
              />
              <Detail
                label="Official Phone"
                :value="profile.official_phone || '-'"
              />
              <Detail
                label="Alternate Email"
                :value="profile.alt_email || '-'"
              />
              <div>
                <p class="text-gray-500">Website</p>
                <p class="font-medium text-gray-800">
                  <a
                    v-if="profile.website"
                    :href="profile.website"
                    target="_blank"
                    class="text-blue-600 hover:underline"
                  >
                    {{ profile.website }}
                  </a>
                  <span v-else>-</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </component>
</template>

<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import DealerLayout from "@/layout/DealerLayout.vue";
import PrinterLayout from "@/layout/PrinterLayout.vue";
import OperatorLayout from "@/layout/OperatorLayout.vue";
import FactoryLayout from "@/layout/FactoryLayout.vue";
import AccountLayout from "@/layout/AccountLayout.vue";
import oemlayout from "@/layout/OemLayout.vue";
import { useFetchData } from "@/composables/useFetchData";

import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export default {
  name: "Profile",
  components: {
    PrinterLayout,
    DealerLayout,
    OperatorLayout,
    AdminLayout,
    FactoryLayout,
    AccountLayout,
    oemlayout,
    Detail: {
      props: ["label", "value"],
      template: `
        <div>
          <p class="text-gray-500">{{ label }}</p>
          <p class="font-medium text-gray-800 break-all">{{ value }}</p>
        </div>
      `,
    },
  },
  data() {
    return {
      role: localStorage.getItem("role"),
      profile: {},
    };
  },
  mounted() {
    this.role = localStorage.getItem("role");
    this.getProfile();
  },
  methods: {
    async getProfile() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/get-profile`);
      await fetchData();
      try {
        if (data.value) {
          this.profile = data.value.data;
        }
      } catch (error) {
        Toastify({
          text: "Error Fetching Profile Details",
          duration: 3000,
          close: true,
          gravity: "top",
          position: "center",
          backgroundColor: "linear-gradient(to right, #ff0033, #ff0033)",
          stopOnFocus: true,
        }).showToast();
      }
    },
  },
  computed: {
    layoutComponent() {
      if (this.role === "admin") return AdminLayout;
      if (this.role === "dealer" || this.role === "rfc") return DealerLayout;
      if (this.role === "printer") return PrinterLayout;
      if (this.role === "operator") return OperatorLayout;
      if (this.role === "factory") return FactoryLayout;
      if (this.role === "account") return AccountLayout;
      if (this.role === "oem") return oemlayout;
      return "div";
    },
  },
};
</script>

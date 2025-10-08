<template>
  <nav
    class="bg-gradient-to-r from-indigo-900 to-green-600 text-white shadow-lg"
  >
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16"
    >
      <!-- Logo -->
      <router-link
        to="/dealer/dashboard"
        class="text-xl font-bold tracking-wide"
      >
        <h1 class="text-white">HSRP Dashboard</h1>
      </router-link>

      <!-- Desktop Navigation Links -->
      <div class="hidden xl:flex space-x-6 text-sm">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :class="route.path === item.to ? activeClass : inactiveClass"
        >
          {{ item.label }}
        </router-link>
      </div>

      <!-- Desktop Right Buttons -->
      <div class="hidden xl:flex items-center space-x-4">
        <LogoutButton />
      </div>

      <!-- Mobile Menu Toggle Button -->
      <!-- Mobile Toggle -->
      <div class="xl:hidden cursor-pointer" @click="toggleMenu">
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </div>
    </div>

    <!-- BACKDROP OVERLAY -->
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 z-40 xl:hidden"
      @click="toggleMenu"
    />

    <!-- Mobile Navigation Menu -->
    <MobileSlideOver :isOpen="isOpen" @close="toggleMenu">
      <div class="flex flex-col space-y-4">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :class="route.path === item.to ? activeClass : inactiveClass"
        >
          {{ item.label }}
        </router-link>

        <div v-if="isLoggedIn" @click="logout" class="mt-6">
          <LogoutButton />
        </div>
      </div>
    </MobileSlideOver>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import { useAuth } from "@/composables/useAuth";
import { useCloseOnResizeLg } from "@/composables/useCloseOnResizeLg";
import LogoutButton from "../LogoutButton.vue";
import MobileSlideOver from "../MobileSlideOver.vue";

const { isLoggedIn } = useAuth();
const isOpen = ref(false);
const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

useCloseOnResizeLg(() => {
  isOpen.value = false;
});

const route = useRoute();

const role = localStorage.getItem("role");
const navItems = ref([]);

if (role === "rfc") {
  navItems.value = [
    { label: "Dashboard", to: "/dealer/dashboard" },
    { label: "Orders", to: "/dealer/orders" },
    { label: "Reports", to: "/dealer/reports" },
    { label: "Notifications", to: "/user-notifications" },
    { label: "Profile", to: "/profile" },
    { label: "Raise Ticket", to: "/raise-ticket" },
    { label: "Settings", to: "/dealer/settings" },
  ];
} else {
  navItems.value = [
    { label: "Dashboard", to: "/dealer/dashboard" },
    { label: "Orders", to: "/dealer/orders" },
    { label: "Upload Orders", to: "/dealer/upload-orders" },
    { label: "Receive Multiple", to: "/dealer/receive-multiple" },
    { label: "Wallet", to: "/dealer/wallet" },
    { label: "Operators", to: "/dealer/fitment-operators" },
    { label: "Reports", to: "/dealer/reports" },
    { label: "Notifications", to: "/user-notifications" },
    { label: "Profile", to: "/profile" },
    { label: "Raise Ticket", to: "/raise-ticket" },
    { label: "Settings", to: "/dealer/settings" },
  ];
}

const activeClass = "text-yellow-300 font-semibold";
const inactiveClass = "hover:text-gray-300";
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<template>
  <nav class="bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16"
    >
      <!-- Logo -->
      <router-link to="/" class="text-xl font-bold tracking-wide"
        >HSRP Portal</router-link
      >

      <!-- Desktop Links -->
      <div class="hidden md:flex space-x-6 text-sm">
        <router-link to="/" class="hover:text-gray-200">Home</router-link>
        <router-link to="/track-order" class="hover:text-gray-200"
          >Order Status</router-link
        >
        <router-link to="/reschedule" class="hover:text-gray-200"
          >Reschedule</router-link
        >
        <router-link
          to="/home-installation-availablity"
          class="hover:text-gray-200"
          >Home Service</router-link
        >
        <router-link to="/contact" class="hover:text-gray-200"
          >Contact Us</router-link
        >
      </div>

      <!-- Right Side Buttons -->
      <div class="hidden md:flex items-center space-x-4">
        <!-- <router-link v-if="isLoggedIn" to="/dashboard" class="hover:text-gray-200 font-semibold">
          Dashboard
        </router-link> -->
        <BaseButton v-if="isLoggedIn" variant="gray" @click="goToDashboard">
          Dashboard
        </BaseButton>

        <button
          v-if="isLoggedIn"
          @click="logout"
          class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition text-sm"
        >
          Logout
        </button>
        <router-link
          v-else
          to="/login"
          class="bg-white text-blue-800 px-4 py-2 rounded hover:bg-gray-100 font-semibold text-sm"
        >
          Login
        </router-link>
      </div>

      <!-- Mobile Toggle -->
      <div class="md:hidden cursor-pointer" @click="toggleMenu">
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
      class="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
      @click="toggleMenu"
    />

    <!-- Mobile Menu -->
    <MobileSlideOver :isOpen="isOpen" @close="toggleMenu">
      <!-- Navigation Links -->
      <div class="flex flex-col space-y-4">
        <router-link
          to="/"
          :class="currentRoute === '/' ? activeClass : inactiveClass"
        >
          Home
        </router-link>
        <router-link
          to="/track-order"
          :class="currentRoute === '/track-order' ? activeClass : inactiveClass"
        >
          Order Status
        </router-link>
        <router-link
          to="/reschedule"
          :class="currentRoute === '/reschedule' ? activeClass : inactiveClass"
        >
          Reschedule
        </router-link>
        <router-link
          to="/home-installation-availablity"
          :class="
            currentRoute === '/home-installation-availablity'
              ? activeClass
              : inactiveClass
          "
        >
          Home Service
        </router-link>
        <router-link
          to="/contact"
          :class="currentRoute === '/contact' ? activeClass : inactiveClass"
        >
          Contact Us
        </router-link>
      </div>

      <!-- Login/Logout -->
      <div :class="['mt-6', !isLoggedIn ? 'flex flex-col max-w-28' : '']">
        <div v-if="isLoggedIn">
          <LogoutButton @click="logout" class="h-9" />
          <BaseButton
            variant="gray"
            size="sm"
            @click="goToDashboard"
            class="ml-3 h-9"
          >
            Dashboard
          </BaseButton>
        </div>

        <router-link
          v-else
          to="/login"
          class="block mt-4 bg-white text-blue-800 px-4 py-2 rounded hover:bg-gray-200 font-semibold text-center"
        >
          Login
        </router-link>
      </div>
    </MobileSlideOver>
  </nav>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "@/composables/useAuth";
import BaseButton from "@/components/BaseButton.vue";
import LogoutButton from "../LogoutButton.vue";
import { XMarkIcon } from "@heroicons/vue/24/outline";
import { useCloseOnResizeLg } from "@/composables/useCloseOnResizeLg";
import MobileSlideOver from "../MobileSlideOver.vue";

const isOpen = ref(false);
const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

useCloseOnResizeLg(() => {
  isOpen.value = false;
});

const router = useRouter();
let currentRoute = router.currentRoute.value.path;
// console.log("routerPath", router.currentRoute.value.path);
const { isLoggedIn, setToken } = useAuth();

const checkAuth = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (token && role && !isLoggedIn.value) {
    setToken(token); // Update the auth state
    // Redirect based on role if not already on a dashboard
    if (!window.location.pathname.includes("dashboard")) {
      goToDashboard();
    }
  }
};

const logout = () => {
  setToken(null);
  localStorage.removeItem("role"); // Clear role on logout
  router.push("/login");
};

// Check authentication status when component mounts
onMounted(() => {
  checkAuth();
});

const goToDashboard = () => {
  const role = localStorage.getItem("role");

  switch (role) {
    case "admin":
      router.push("/admin/dashboard");
      break;
    case "support":
      router.push("/support/dashboard");
      break;
    case "operator":
      router.push("/operator/dashboard");
      break;
    case "account":
      router.push("/account/dashboard");
      break;
    case "dealer":
    case "rfc":
      router.push("/dealer/dashboard");
      break;
    case "printer":
      router.push("/printer/dashboard");
      break;
    case "factory":
      router.push("/factory/dashboard");
      break;
    default:
      router.push("/"); // fallback
  }
};

// Tailwind classes for active/inactive nav links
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

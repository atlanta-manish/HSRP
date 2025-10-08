<template>
  <nav class="bg-gradient-to-r from-blue-700 to-green-700 text-white shadow-lg">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16"
    >
      <!-- Logo -->
      <router-link
        to="/account/dashboard"
        class="text-xl border border-l p-1 font-bold tracking-wide"
      >
        Dashboard
      </router-link>

      <!-- Desktop Links -->
      <div class="hidden md:flex space-x-6 text-sm">
        <router-link to="/account/dashboard" class="hover:text-gray-200"
          >Dashboard</router-link
        >
        <router-link to="/profile" class="hover:text-gray-200"
          >Profile</router-link
        >
        <router-link to="/account/payment" class="hover:text-gray-200"
          >Payments</router-link
        >
        <router-link to="/account/refunds" class="hover:text-gray-200"
          >Refunds</router-link
        >
        <router-link to="/user-notifications" class="hover:text-gray-200"
          >Notifications</router-link
        >
        <router-link to="/raise-ticket" class="hover:text-gray-200"
          >Raise Ticket</router-link
        >
      </div>

      <!-- Right Buttons -->
      <div class="hidden md:flex items-center space-x-4">
        <LogoutButton />
      </div>

      <!-- Mobile Toggle -->
      <div class="md:hidden cursor-pointer ml-auto" @click="toggleMenu">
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
      <div class="flex flex-col space-y-4">
        <router-link
          to="/account/dashboard"
          :class="
            route.path === '/account/dashboard' ? activeClass : inactiveClass
          "
          >Dashboard</router-link
        >
        <router-link
          to="/profile"
          :class="route.path === '/profile' ? activeClass : inactiveClass"
          >Profile</router-link
        >
        <router-link
          to="/account/payment"
          :class="
            route.path === '/account/payment' ? activeClass : inactiveClass
          "
          >Payments</router-link
        >
        <router-link
          to="/account/refunds"
          :class="
            route.path === '/account/refunds' ? activeClass : inactiveClass
          "
          >Refunds</router-link
        >
        <router-link
          to="/user-notifications"
          :class="
            route.path === '/user-notifications' ? activeClass : inactiveClass
          "
          >Notifications</router-link
        >
        <router-link
          to="/raise-ticket"
          :class="route.path === '/raise-ticket' ? activeClass : inactiveClass"
          >Raise Ticket</router-link
        >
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

<template>
  <nav class="bg-gradient-to-r from-blue-700 to-green-700 text-white shadow-lg">
    <div
      class="mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16"
    >
      <!-- Logo -->
      <!-- <router-link to="/admin/dashboard" class="text-xl font-bold tracking-wide">
        Dashboard
      </router-link> -->

      <!-- Desktop Links -->
      <div class="hidden xl:flex space-x-6 text-sm">
        <router-link
          to="/admin/dashboard"
          :class="
            route.path === '/admin/dashboard' ? activeClass : inactiveClass
          "
          >Dashboard</router-link
        >

        <router-link
          to="/admin/orders"
          :class="route.path === '/admin/orders' ? activeClass : inactiveClass"
          >Orders</router-link
        >

        <router-link
          to="/admin/pricing"
          :class="route.path === '/admin/pricing' ? activeClass : inactiveClass"
          >HSRP Pricing</router-link
        >

        <router-link
          to="/admin/overdraft"
          :class="
            route.path === '/admin/overdraft' ? activeClass : inactiveClass
          "
          >Overdraft</router-link
        >

        <router-link
          to="/admin/zone-management"
          :class="
            route.path === '/admin/zone-management'
              ? activeClass
              : inactiveClass
          "
          >Zone Management</router-link
        >

        <router-link
          to="/user-notifications"
          :class="
            route.path === '/user-notifications' ? activeClass : inactiveClass
          "
          >Notifications</router-link
        >
        <router-link
          to="/admin/settings"
          :class="
            route.path === '/admin/settings' ? activeClass : inactiveClass
          "
          >Settings</router-link
        >

        <router-link
          to="/admin/registration"
          :class="
            route.path === '/admin/registration' ? activeClass : inactiveClass
          "
          >Registration</router-link
        >

        <router-link
          to="/admin/commission"
          :class="
            route.path === '/admin/commission' ? activeClass : inactiveClass
          "
          >Commission</router-link
        >

        <router-link
          to="/profile"
          :class="route.path === '/profile' ? activeClass : inactiveClass"
          >Profile</router-link
        >

        <router-link
          to="/raise-ticket"
          :class="route.path === '/raise-ticket' ? activeClass : inactiveClass"
          >Support
        </router-link>

        <router-link
          to="/admin/reports"
          :class="route.path === '/admin/reports' ? activeClass : inactiveClass"
          >Reports</router-link
        >
      </div>

      <!-- Right Buttons -->
      <div class="hidden xl:flex items-center space-x-4">
        <LogoutButton />
      </div>

      <!-- Mobile Toggle -->
      <div class="xl:hidden cursor-pointer ml-auto" @click="toggleMenu">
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

    <!-- Mobile Menu -->
    <MobileSlideOver :isOpen="isOpen" @close="toggleMenu">
      <div class="flex flex-col space-y-4">
        <router-link
          to="/admin/dashboard"
          :class="
            route.path === '/admin/dashboard' ? activeClass : inactiveClass
          "
          >Dashboard</router-link
        >

        <router-link
          to="/admin/orders"
          :class="route.path === '/admin/orders' ? activeClass : inactiveClass"
          >Orders</router-link
        >

        <router-link
          to="/admin/pricing"
          :class="route.path === '/admin/pricing' ? activeClass : inactiveClass"
          >Pricing</router-link
        >

        <router-link
          to="/admin/overdraft"
          :class="
            route.path === '/admin/overdraft' ? activeClass : inactiveClass
          "
          >Overdraft</router-link
        >

        <router-link
          to="/admin/zone-management"
          :class="
            route.path === '/admin/zone-management'
              ? activeClass
              : inactiveClass
          "
          >Zone Management</router-link
        >

        <router-link
          to="/raise-ticket"
          :class="route.path === '/raise-ticket' ? activeClass : inactiveClass"
          >Raise Ticket</router-link
        >
        <router-link
          to="/user-notifications"
          :class="
            route.path === '/user-notifications' ? activeClass : inactiveClass
          "
          >Notifications</router-link
        >
        <router-link
          to="/admin/settings"
          :class="
            route.path === '/admin/settings' ? activeClass : inactiveClass
          "
          >Settings</router-link
        >

        <router-link
          to="/admin/registration"
          :class="
            route.path === '/admin/registration' ? activeClass : inactiveClass
          "
          >Registration</router-link
        >

        <router-link
          to="/admin/commission"
          :class="
            route.path === '/admin/commission' ? activeClass : inactiveClass
          "
          >Commission</router-link
        >

        <router-link
          to="/profile"
          :class="route.path === '/profile' ? activeClass : inactiveClass"
          >Profile</router-link
        >

        <router-link
          to="/admin/reports"
          :class="route.path === '/admin/reports' ? activeClass : inactiveClass"
          >Reports</router-link
        >
      </div>

      <div v-if="isLoggedIn" @click="logout" class="mt-6">
        <LogoutButton />
      </div>
    </MobileSlideOver>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import { useAuth } from "@/composables/useAuth";
import LogoutButton from "../LogoutButton.vue";
import { useCloseOnResizeLg } from "@/composables/useCloseOnResizeLg";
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

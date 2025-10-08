<template>
  <nav
    class="backdrop-blur bg-white/80 dark:bg-gray-900/90 border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors"
  >
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16"
    >
      <!-- Logo -->
      <router-link
        to="/factory/dashboard"
        class="flex items-center gap-2 text-2xl font-bold tracking-wide text-gray-800 dark:text-gray-100"
      >
        <span
          class="bg-gradient-to-r from-green-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
          >FACTORY One</span
        >
        <span
          class="hidden sm:inline-block text-base font-light text-gray-500 dark:text-gray-400"
          >Dashboard</span
        >
      </router-link>

      <!-- Desktop Links -->
      <ul
        class="hidden text-green-100 md:flex items-center gap-1 text-sm font-medium"
      >
        <li>
          <router-link to="/factory/inventory" class="nav-link"
            >Inventory</router-link
          >
        </li>

        <li>
          <router-link to="/factory/reports" class="nav-link"
            >Reports</router-link
          >
        </li>

        <li>
          <router-link to="/profile" class="nav-link">Profile</router-link>
        </li>

        <li>
          <router-link to="/user-notifications" class="nav-link relative">
            Notifications
          </router-link>
        </li>
      </ul>

      <!-- Right Side (Username + Logout) -->
      <div class="hidden text-green-100 md:flex items-center gap-4">
        <LogoutButton />
      </div>

      <!-- Mobile Toggle -->
      <button
        class="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        @click="toggleMenu"
      >
        <svg
          class="w-7 h-7 text-gray-700 dark:text-gray-100"
          fill="none"
          stroke="currentColor"
        >
          <path
            v-if="!isOpen"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-fade">
      <div
        v-if="isOpen"
        class="md:hidden px-4 pb-4 pt-2 flex flex-col gap-2 bg-white/95 dark:bg-gray-900/98 text-gray-800 dark:text-gray-100 rounded-b-3xl shadow-xl"
      >
        <router-link to="/factory/inventory" class="mobile-link"
          >Inventory</router-link
        >
        <router-link to="/factory/orders" class="mobile-link"
          >Payment Orders</router-link
        >
        <div>
          <button
            @click="printersOpen = !printersOpen"
            class="mobile-link flex items-center gap-1 w-full"
          >
            Printers
            <svg
              class="w-3 h-3 ml-1 transition-transform"
              :class="{ 'rotate-90': printersOpen }"
              fill="none"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 9l6 6 6-6"
              />
            </svg>
          </button>
          <transition name="fade">
            <div v-if="printersOpen" class="pl-4 flex flex-col gap-1 mt-1">
              <router-link to="/factory/printers/manage" class="mobile-sublink"
                >Manage Printers</router-link
              >
              <router-link to="/factory/printers/logs" class="mobile-sublink"
                >Printer Logs</router-link
              >
            </div>
          </transition>
        </div>
        <router-link to="/factory/reports" class="mobile-link"
          >Reports</router-link
        >
        <div>
          <button
            @click="settingsOpen = !settingsOpen"
            class="mobile-link flex items-center gap-1 w-full"
          >
            Settings
            <svg
              class="w-3 h-3 ml-1 transition-transform"
              :class="{ 'rotate-90': settingsOpen }"
              fill="none"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 9l6 6 6-6"
              />
            </svg>
          </button>
          <transition name="fade">
            <div v-if="settingsOpen" class="pl-4 flex flex-col gap-1 mt-1">
              <router-link to="/factory/settings/profile" class="mobile-sublink"
                >Profile</router-link
              >
              <router-link
                to="/factory/settings/preferences"
                class="mobile-sublink"
                >Preferences</router-link
              >
            </div>
          </transition>
        </div>
        <router-link
          to="/user-notifications"
          class="mobile-link flex items-center gap-1"
        >
          Notifications
          <span
            class="bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full shadow ml-1"
            >5</span
          >
        </router-link>
        <LogoutButton />
      </div>
    </transition>
  </nav>
</template>

<script>
import LogoutButton from "../LogoutButton.vue";

export default {
  name: "FactoryHeader",
  props: {
    username: {
      type: String,
      default: "",
    },
  },
  components: {
    LogoutButton,
  },
  data() {
    return {
      isOpen: false,
      printersOpen: false,
      settingsOpen: false,
      openDropdown: null,
    };
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
      if (!this.isOpen) {
        this.printersOpen = false;
        this.settingsOpen = false;
      }
    },
    submenuBeforeEnter(el) {
      el.style.height = "0";
      el.style.opacity = "0";
    },
    submenuEnter(el) {
      el.style.transition = "height 0.3s cubic-bezier(.4,0,.2,1), opacity 0.2s";
      el.style.height = el.scrollHeight + "px";
      el.style.opacity = "1";
    },
    submenuAfterEnter(el) {
      el.style.height = "auto";
      el.style.transition = "";
    },
    submenuBeforeLeave(el) {
      el.style.height = el.scrollHeight + "px";
      el.style.opacity = "1";
    },
    submenuLeave(el) {
      el.style.transition = "height 0.3s cubic-bezier(.4,0,.2,1), opacity 0.2s";
      el.style.height = "0";
      el.style.opacity = "0";
    },
    submenuAfterLeave(el) {
      el.style.transition = "";
    },
  },
};
</script>

<style scoped>
.nav-link {
  @apply px-4 py-2 hover:bg-gradient-to-r hover:from-green-400 hover:via-blue-400 hover:to-cyan-400 hover:bg-clip-text hover:text-transparent relative;
}

.submenu-link {
  @apply block px-4 py-2 dark:text-gray-100 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition;
}

.dropdown-menu {
  overflow: hidden;
}

.mobile-link {
  @apply px-4 py-2 rounded-xl transition hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-400;
}

.mobile-sublink {
  @apply px-4 py-1 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition;
}

.fade-enter-active,
.fade-leave-active,
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>

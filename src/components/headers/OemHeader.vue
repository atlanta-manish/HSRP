  <template>
  <nav class="bg-gradient-to-r from-indigo-900 to-green-600 text-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      <!-- Logo -->
      <router-link to="/oem/dashboard" class="text-xl font-bold tracking-wide">
        <h1 class="text-white">HSRP Dashboard</h1>
      </router-link>

      <!-- Desktop Navigation Links -->
      <div class="hidden md:flex space-x-6 text-sm">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to"
          :class="route.path === item.to ? activeClass : inactiveClass">
          {{ item.label }}
        </router-link>
      </div>

      <!-- Desktop Right Buttons -->
      <div class="hidden md:flex items-center space-x-4">
        <LogoutButton />
      </div>

      <!-- Mobile Menu Toggle Button -->
      <div class="md:hidden cursor-pointer" @click="toggleMenu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </div>
    </div>

    <!-- Mobile Navigation Menu -->
    <transition name="fade">
      <div v-if="isOpen" class="md:hidden px-4 pb-4 flex flex-col space-y-2 bg-gray-800 text-sm">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to"
          :class="route.path === item.to ? activeClass : inactiveClass">
          {{ item.label }}
        </router-link>
        <LogoutButton />
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import LogoutButton from '../LogoutButton.vue'

const isOpen = ref(false)
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const route = useRoute()

// Navigation items for easy management
const navItems = [
  { label: 'Dashboard', to: '/oem/dashboard' },
  { label: 'Operators', to: '/oem/fitment-operators' },
  { label: 'Reports', to: '/oem/reports' },
  { label: 'Notifications', to: '/user-notifications' },
  { label: 'Profile', to: '/profile' },
  { label: 'Raise Ticket', to: '/raise-ticket' },
]

// Tailwind classes for active/inactive nav links
const activeClass = 'text-yellow-300 font-semibold'
const inactiveClass = 'hover:text-gray-300'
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
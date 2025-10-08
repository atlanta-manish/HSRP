  <template>
    <nav class="bg-gradient-to-r from-black via-gray-800 to-black text-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <!-- Logo -->
        <router-link to="/admin/dashboard" class="text-xl border border-l p-1  font-bold tracking-wide">
          Dashboard
        </router-link>
        
        <!-- Desktop Links -->
        <div class="hidden md:flex space-x-6 text-sm">
          <router-link to="/printer/dashboard" class="hover:text-gray-200">Dashboard</router-link>
          <router-link to="/printer/orders" class="hover:text-gray-200">Orders History</router-link>
          <router-link to="/printer/map-orders" class="hover:text-gray-200">Map Orders</router-link>
          <router-link to="/printer/printer-stocks" class="hover:text-gray-200">Stocks</router-link>
          <router-link to="/printer/reports" class="hover:text-gray-200">Reports</router-link>
          <router-link to="/user-notifications" class="hover:text-gray-200">Notifications</router-link>
           <router-link to="/profile" class="hover:text-gray-200">Profile</router-link>
           <router-link to="/raise-ticket" class="hover:text-gray-200">Raise Ticket</router-link>
        </div>
  
        <!-- Right Buttons -->
        <div class="hidden md:flex items-center space-x-4">
          <LogoutButton />
        </div>
  
        <!-- Mobile Toggle -->
        <div class="md:hidden cursor-pointer" @click="toggleMenu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </div>
  
      <!-- Mobile Menu -->
      <transition name="fade">
        <div v-if="isOpen" class="md:hidden px-4 pb-4 flex flex-col space-y-2 bg-gray-800 text-sm">
          <router-link to="/printer/dashboard" class="hover:text-gray-200">Dashboard</router-link>
          <router-link to="/printer/orders" class="hover:text-gray-200">Orders</router-link>
          <router-link to="/printer/map-orders" class="hover:text-gray-200">Map Orders</router-link>
          <router-link to="/printer/printer-stocks" class="hover:text-gray-200">Stocks</router-link>
          <router-link to="/printer/reports" class="hover:text-gray-200">Reports</router-link>
          <router-link to="/profile" class="hover:text-gray-200">Profile</router-link>
          <router-link to="/user-notifications" class="hover:text-gray-200">Notifications</router-link>
           <router-link to="/raise-ticket" class="hover:text-gray-200">Raise Ticket</router-link>

          <LogoutButton />
        </div>
      </transition>
    </nav>
  </template>
  
  <script setup>
  
  import { ref } from 'vue'
  import LogoutButton from '../LogoutButton.vue'
  
  const isOpen = ref(false)
  const toggleMenu = () => {
    isOpen.value = !isOpen.value
  }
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
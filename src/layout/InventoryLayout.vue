<template>
  <div class="flex h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed md:relative z-30 flex flex-col h-full transition-all duration-300 shadow-xl',
        sidebarOpen ? 'w-72' : 'w-16',
        'backdrop-blur bg-white/90 dark:bg-gray-900/90 border-r border-gray-200 dark:border-gray-800'
      ]"
    >
      <!-- Profile Section -->
      <div class="flex items-center gap-3 px-6 py-6 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80">
        <div v-if="sidebarOpen" class="flex flex-col">
          <span class="bg-gradient-to-r from-green-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">FACTORY One</span>
        </div>
        <button @click="toggleSidebar" class="ml-auto p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor">
            <path v-if="sidebarOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M6 18L18 6M6 6l12 12" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <!-- Search Bar -->
      <div v-if="sidebarOpen" class="px-6 py-4">
        <input
          type="text"
          placeholder="Search..."
          class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/90 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-green-300 transition"
        />
      </div>
      <!-- Navigation -->
      <nav class="flex-1 py-4 overflow-y-auto custom-scrollbar">
        <div v-for="item in menuItems" :key="item.name" class="mb-1">
          <div
            @click="handleMenuClick(item)"
            :class="[
              'flex items-center gap-4 px-6 py-3 rounded-lg cursor-pointer transition-all group relative',
              currentView === item.name ? 'bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100 shadow' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200'
            ]"
          >
            <span class="text-2xl transition-transform group-hover:scale-110" v-html="item.icon"></span>
            <span v-if="sidebarOpen" class="flex-1 font-medium">{{ item.name }}</span>
            <!-- Notification badge -->
            <span v-if="item.badge && sidebarOpen" class="ml-2 px-2 py-0.5 text-xs rounded-full bg-green-500 text-white shadow">
              {{ item.badge }}
            </span>
            <!-- Submenu arrow -->
            <svg v-if="item.children && sidebarOpen" :class="['w-4 h-4 ml-auto transition-transform', openSubmenu === item.name ? 'rotate-90' : '']" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <!-- Submenu with smooth transition -->
          <transition
            @before-enter="submenuBeforeEnter"
            @enter="submenuEnter"
            @after-enter="submenuAfterEnter"
            @before-leave="submenuBeforeLeave"
            @leave="submenuLeave"
            @after-leave="submenuAfterLeave"
          >
            <div
              v-if="item.children && openSubmenu === item.name && sidebarOpen"
              class="ml-8 mt-1 space-y-1 overflow-hidden submenu-wrapper"
            >
              <div
                v-for="sub in item.children"
                :key="sub.name"
                @click.stop="currentView = sub.name"
                :class="[
                  'flex items-center gap-2 px-4 py-2 rounded-md cursor-pointer transition-all text-sm',
                  currentView === sub.name ? 'bg-green-200 text-green-900 dark:bg-green-800 dark:text-green-100' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                ]"
              >
                <span v-html="sub.icon"></span>
                <span>{{ sub.name }}</span>
              </div>
            </div>
          </transition>
        </div>
      </nav>
      <!-- Social Links -->
      <div v-if="sidebarOpen" class="px-6 py-4 flex gap-3 justify-center border-t border-gray-200 dark:border-gray-800">
        <a href="#" class="rounded-full bg-gray-100 dark:bg-gray-800 p-2 hover:bg-green-100 dark:hover:bg-green-900 transition">
          <svg class="w-5 h-5 text-green-600 dark:text-green-300" fill="currentColor"><!-- Facebook Icon --></svg>
        </a>
        <a href="#" class="rounded-full bg-gray-100 dark:bg-gray-800 p-2 hover:bg-green-100 dark:hover:bg-green-900 transition">
          <svg class="w-5 h-5 text-blue-500 dark:text-blue-300" fill="currentColor"><!-- Twitter Icon --></svg>
        </a>
        <a href="#" class="rounded-full bg-gray-100 dark:bg-gray-800 p-2 hover:bg-green-100 dark:hover:bg-green-900 transition">
          <svg class="w-5 h-5 text-pink-500 dark:text-pink-300" fill="currentColor"><!-- Instagram Icon --></svg>
        </a>
      </div>
    </aside>

    <!-- Overlay for mobile -->
    <div v-if="sidebarOpen && isMobile" @click="sidebarOpen = false" class="fixed inset-0 bg-black/30 z-20 md:hidden"></div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col ml-0 md:ml-0 transition-all duration-300">
      <FactoryHeader />
      <main class="p-8 overflow-auto min-h-0">
        <component :is="getComponent(currentView)" />
      </main>
    </div>
  </div>
</template>

<script>
import Inventory from '@/components/inventory/Inventory.vue'
import Payments from '@/components/inventory/Payments.vue'
import Printers from '@/components/inventory/Printers.vue'
import Reports from '@/components/inventory/Reports.vue'
import Settings from '@/components/inventory/Settings.vue'
import Notifications from '@/components/inventory/Notifications.vue'
import FactoryHeader from '@/components/headers/FactoryHeader.vue'

export default {
  name: 'DashboardLayout',
  components: {
    Inventory,
    FactoryHeader,
    Payments,
    Printers,
    Reports,
    Settings,
    Notifications,
  },
  data() {
    return {
      sidebarOpen: window.innerWidth >= 768,
      currentView: 'Inventory',
      openSubmenu: null,
      isDark: false,
      menuItems: [
        {
          name: 'Inventory', icon: '📦',
          children: [
            { name: 'Raw Materials', icon: '🪵' },
            { name: 'Finished Goods', icon: '📦' },
          ]
        },
        { name: 'Payment Orders', icon: '💳', badge: 2 },
        {
          name: 'Printers', icon: '🖨️',
          children: [
            { name: 'Manage Printers', icon: '🛠️' },
            { name: 'Printer Logs', icon: '📄' }
          ]
        },
        { name: 'Reports', icon: '📊' },
        {
          name: 'Settings', icon: '⚙️',
          children: [
            { name: 'Profile', icon: '👤' },
            { name: 'Preferences', icon: '🔧' }
          ]
        },
        { name: 'Notifications', icon: '🔔', badge: 5 },
      ]
    }
  },
  computed: {
    isMobile() {
      return window.innerWidth < 768;
    }
  },
  mounted() {
    window.addEventListener('resize', this.handleResize);
    this.isDark = localStorage.getItem('theme') === 'dark';
    document.documentElement.classList.toggle('dark', this.isDark);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    getComponent(view) {
      const map = {
        'Inventory': 'Inventory',
        'Raw Materials': 'Inventory',
        'Finished Goods': 'Inventory',
        'Payment Orders': 'Payments',
        'Printers': 'Printers',
        'Manage Printers': 'Printers',
        'Printer Logs': 'Printers',
        'Reports': 'Reports',
        'Settings': 'Settings',
        'Profile': 'Settings',
        'Preferences': 'Settings',
        'Notifications': 'Notifications',
      }
      return map[view] || 'NotFound'
    },
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen;
    },
    handleMenuClick(item) {
      if (item.children) {
        this.openSubmenu = this.openSubmenu === item.name ? null : item.name;
      } else {
        this.currentView = item.name;
        this.openSubmenu = null;
        if (this.isMobile) this.sidebarOpen = false;
      }
    },
    handleResize() {
      if (window.innerWidth < 768) {
        this.sidebarOpen = false;
      } else {
        this.sidebarOpen = true;
      }
    },
    toggleDark() {
      this.isDark = !this.isDark;
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', this.isDark);
    },
    // --- Smooth submenu transition hooks ---
    submenuBeforeEnter(el) {
      el.style.height = '0';
      el.style.opacity = '0';
    },
    submenuEnter(el) {
      el.style.transition = 'height 0.3s cubic-bezier(.4,0,.2,1), opacity 0.2s';
      el.style.height = el.scrollHeight + 'px';
      el.style.opacity = '1';
    },
    submenuAfterEnter(el) {
      el.style.height = 'auto';
      el.style.transition = '';
    },
    submenuBeforeLeave(el) {
      el.style.height = el.scrollHeight + 'px';
      el.style.opacity = '1';
    },
    submenuLeave(el) {
      el.style.transition = 'height 0.3s cubic-bezier(.4,0,.2,1), opacity 0.2s';
      el.style.height = '0';
      el.style.opacity = '0';
    },
    submenuAfterLeave(el) {
      el.style.transition = '';
    }
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar,
main::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-thumb,
main::-webkit-scrollbar-thumb {
  background-color: rgba(100, 100, 100, 0.12);
  border-radius: 10px;
}
.submenu-wrapper {
  overflow: hidden;
}
</style>

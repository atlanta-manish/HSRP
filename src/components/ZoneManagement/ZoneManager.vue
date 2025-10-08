<template>
  <div class="flex min-h-screen bg-gradient-to-tr from-gray-50 to-gray-100">
    <!-- Sidebar Navigation -->
    <aside class="w-60 bg-white border-r flex flex-col rounded-md">
      <div class="p-6 border-b flex items-center gap-2">
        <h2 class="text-xl font-bold text-gray-800 tracking-tight">
          Zone Management
        </h2>
      </div>
      <nav class="flex-1 p-2">
        <ul class="space-y-2">
          <li
            v-for="(tab, index) in tabs"
            :key="tab.key"
            @click="activeTab = index"
            :class="[
              'flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all font-medium',
              activeTab === index
                ? 'bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500 text-white shadow-lg'
                : 'text-gray-700 hover:bg-blue-100 hover:text-blue-600',
            ]"
          >
            <component :is="tab.icon" class="w-5 h-5" />
            <span>{{ tab.label }}</span>
          </li>
        </ul>
      </nav>
      <div class="p-4 text-xs text-gray-400 border-t">© 2025 Zone Manager</div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-auto rounded-md">
      <transition name="fade" mode="out-in">
        <div :key="tabs[activeTab].key">
          <component :is="tabs[activeTab].component" />
        </div>
      </transition>
    </main>
  </div>
</template>

<script>
import {
  HomeIcon,
  MapIcon,
  UserGroupIcon,
  PrinterIcon,
  UserIcon,
} from "@heroicons/vue/24/outline";

import DealerMapper from "./DealerMapper.vue";
import PrinterMapper from "./PrinterMapper.vue";
import ServiceableState from "./ServiceableState.vue";
import ServiceableCity from "./ServiceableCity.vue";
import ZoneMapper from "./ZoneMapper.vue";

export default {
  name: "ZoneManager",
  components: {
    DealerMapper,
    PrinterMapper,
    ZoneMapper,
    ServiceableState,
    ServiceableCity,
    HomeIcon,
    MapIcon,
    UserGroupIcon,
    PrinterIcon,
    UserIcon,
  },
  data() {
    return {
      activeTab: 0,
      tabs: [
        {
          key: "serviceable-state",
          label: "Serviceable State",
          component: "ServiceableState",
          icon: "MapIcon",
        },
        {
          key: "serviceable-city",
          label: "Serviceable City",
          component: "ServiceableCity",
          icon: "MapIcon",
        },
        {
          key: "zone-mapper",
          label: "Zone Mapper",
          component: "ZoneMapper",
          icon: "HomeIcon",
        },
        {
          key: "printer-mapping",
          label: "Printers Mapper",
          component: "PrinterMapper",
          icon: "PrinterIcon",
        },
        {
          key: "dealer-mapping",
          label: "Dealers Mapper",
          component: "DealerMapper",
          icon: "UserGroupIcon",
        },
      ],
    };
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

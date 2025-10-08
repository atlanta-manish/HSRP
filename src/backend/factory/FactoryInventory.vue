<template>
  <FactoryLayout>
    <!-- Fullscreen wrapper to center layout -->
    <div
      class="flex justify-center items-start min-h-screen bg-gray-100 py-6 px-4"
    >
      <!-- Inner container -->
      <div
        class="flex w-full max-w-screen-2xl bg-gray-50 shadow-sm rounded-lg overflow-hidden"
      >
        <!-- Sidebar -->
        <aside class="w-64 bg-white border-r flex flex-col py-6 px-4 shadow-lg">
          <div
            class="text-2xl font-extrabold text-gray-700 mb-6 tracking-tight flex items-center gap-2 select-none"
          >
            <span class="px-2">HSRP</span>
            <span class="text-gray-600">Inventory</span>
          </div>
          <nav class="flex-1 overflow-y-auto">
            <ul>
              <li
                v-for="item in menuItems"
                :key="item.key"
                @click="activeKey = item.key"
                :class="[
                  'flex items-center gap-3 mb-3 px-4 py-2 rounded-lg cursor-pointer transition font-medium select-none',
                  activeKey === item.key
                    ? 'bg-gray-700 text-white shadow'
                    : 'hover:bg-gray-100 text-gray-700',
                ]"
              >
                <span v-if="item.icon" :class="item.icon + ' text-lg'"></span>
                {{ item.label }}
              </li>
            </ul>
          </nav>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 flex flex-col min-h-full bg-gray-100 overflow-auto">
          <section class="flex-1 flex flex-col justify-start">
            <GlobalLoader v-if="isLoading" message="Loading dashboard..." />
            <div
              class="bg-white w-full transition-all duration-300 rounded-lg shadow p-6"
              style="min-height: 80vh"
            >
              <KeepAlive>
                <component :is="currentComponent" />
              </KeepAlive>
            </div>
          </section>
        </main>
      </div>
    </div>
  </FactoryLayout>
</template>

<script setup>
import { ref, computed, KeepAlive } from "vue";
import FactoryLayout from "@/layout/FactoryLayout.vue";
import PlateSku from "@/components/inventory/PlateSku.vue";
import ProductInventory from "@/components/inventory/ProductInventory.vue";
import GlobalLoader from "@/components/GlobalLoader.vue";

const isLoading = ref(false);

const menuItems = [
  {
    key: "inventory",
    label: "Product Inventory",
    component: ProductInventory,
    icon: "fas fa-boxes",
  },
  {
    key: "plateSku",
    label: "Plate SKU Entry",
    component: PlateSku,
    icon: "fas fa-id-badge",
  },
];

const activeKey = ref("inventory");

const currentComponent = computed(() => {
  return (
    menuItems.find((item) => item.key === activeKey.value)?.component ||
    ProductInventory
  );
});
</script>

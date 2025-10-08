<template>
  <AdminLayout>
    <Card title="Reports" widthClass="max-w-4xl mx-auto">
      <!-- Header slot -->
      <template #head>
        <div class="flex items-center justify-between w-full">
          <p class="text-lg font-semibold text-gray-800">
            Choose a page to visit
          </p>
        </div>
      </template>

      <!-- Route links list -->
      <ul class="space-y-2">
        <li v-for="route in routes" :key="route.path">
          <router-link
            :to="route.path"
            class="flex justify-between items-center gap-3 px-5 py-3 rounded-md bg-white border border-gray-200 shadow-sm hover:bg-gray-50 hover:shadow-md transition duration-200"
          >
            <!-- Optional icon placeholder -->

            <span class="text-gray-700 font-medium">{{ route.name }}</span>
            <svg
              class="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 12h13m0 0l-5-5m5 5l-5 5"
              />
            </svg>
          </router-link>
        </li>
      </ul>
    </Card>
  </AdminLayout>
</template>

<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import Card from "@/components/Card.vue";

export default {
  name: "RouteList",
  components: {
    AdminLayout,
    Card,
  },
  data() {
    return {
      routes: [
        { name: "Pricing Logs", path: "/admin/rate-change-logs" },
        { name: "Daily Orders", path: "/admin/daily-orders" },
        { name: "Dynamic Stock Report", path: "/admin/dynamic-stock-report" },
        { name: "Printer Inventory", path: "/printer-inventory" },
        { name: "Plate Transactions", path: "/admin/plate-transactions" },
        {
          name: "Commission Distribution Report",
          path: "/admin/commissions-report",
        },
        { name: "Commission Logs", path: "/admin/commission-logs" },
        { name: "Printer Dispatch Report", path: "/printer-dispatch-report" },
      ],
    };
  },
};
</script>

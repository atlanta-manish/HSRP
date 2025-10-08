<template>
  <DealerLayout>
    <Card
      title="Dealer Reports"
      widthClass="max-w-4xl mx-auto"
      class="shadow-lg border border-gray-100"
    >
      <template #head>
        <div class="flex items-center justify-between w-full">
          <p class="text-base font-semibold text-gray-700">
            Choose a report to view
          </p>
        </div>
      </template>

      <ul class="space-y-3 divide-gray-300">
        <li v-for="report in reports" :key="report.path">
          <router-link
            :to="report.path"
            class="block px-4 py-2 border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition rounded-md shadow-sm hover:shadow-md"
            :class="{ 'opacity-50 cursor-not-allowed': report.disabled }"
            @click.prevent="report.disabled ? null : null"
          >
            <div class="flex items-center justify-start">
              <component :is="report.icon" class="w-5 h-5 mr-3 text-blue-500" />
              <div>
                <h3 class="font-medium">{{ report.name }}</h3>
                <p class="text-sm text-gray-500 font-normal">
                  {{ report.description }}
                </p>
              </div>
              <svg
                class="w-8 h-8 text-gray-400 ml-auto"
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
            </div>
          </router-link>
        </li>
      </ul>
    </Card>
  </DealerLayout>
</template>

<script>
import DealerLayout from "@/layout/DealerLayout.vue";
import Card from "@/components/Card.vue";
import { DocumentTextIcon, CalendarIcon } from "@heroicons/vue/24/outline";

export default {
  name: "DealerReports",
  components: {
    DealerLayout,
    Card,
    DocumentTextIcon,
    CalendarIcon,
  },
  data() {
    return {
      reports: [
        {
          name: "Daily Orders Report",
          description: "View and export daily order statistics",
          path: "/dealer/reports/daily-orders",
          icon: "DocumentTextIcon",
          disabled: false,
        },
      ],
    };
  },
};
</script>

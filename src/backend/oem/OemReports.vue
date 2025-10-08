<template>
  <OemLayout>
    <Card title="OEM Reports" widthClass="max-w-4xl mx-auto">
      <template #head>
        <div class="flex items-center justify-between w-full">
          <p class="text-base font-semibold text-gray-700">Choose a report to view</p>
        </div>
      </template>

      <ul class="space-y-3">
        <li v-for="report in reports" :key="report.path">
          <router-link
            :to="report.path"
            class="block px-5 py-3 bg-gray-50 text-gray-700 font-medium hover:bg-gray-100 transition"
            :class="{ 'opacity-50 cursor-not-allowed': report.disabled }"
            @click.prevent="report.disabled ? null : null"
          >
            <div class="flex items-center">
              <component :is="report.icon" class="w-5 h-5 mr-3 text-blue-500" />
              <div>
                <h3 class="font-medium">{{ report.name }}</h3>
                <p class="text-sm text-gray-500 font-normal">{{ report.description }}</p>
              </div>
            </div>
          </router-link>
        </li>
      </ul>
    </Card>
  </OemLayout>
</template>

<script>
import OemLayout from '@/layout/OemLayout.vue';
import Card from '@/components/Card.vue';
import { DocumentTextIcon, CalendarIcon } from '@heroicons/vue/24/outline';

export default {
  name: 'OemReports',
  components: {
    OemLayout,
    Card,
    DocumentTextIcon,
    CalendarIcon,
  },
  data() {
    return {
      reports: [
    
      ],
    };
  },
};
</script>

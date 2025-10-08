<template>
    <FactoryLayout>
      <Card title="Factory Reports" widthClass="max-w-4xl mx-auto">
        <template #head>
          <div class="flex items-center justify-between w-full">
            <p class="text-base font-semibold text-gray-700">Choose a report to view</p>
          </div>
        </template>
  
        <ul class="space-y-3">
          <li>
            <router-link
              to="/printer-inventory"
              class="block px-5 py-3 bg-gray-50 text-gray-700 font-medium hover:bg-gray-100 transition"
            >
              Printer Inventory
            </router-link>
          </li>
        </ul>
      </Card>
    </FactoryLayout>
  </template>
  
  <script>
  import FactoryLayout from '@/layout/FactoryLayout.vue'
  import Card from '@/components/Card.vue'
  
  export default {
    name: 'FactoryReports',
    components: {
      FactoryLayout,
      Card,
    },
  }
  </script>
  
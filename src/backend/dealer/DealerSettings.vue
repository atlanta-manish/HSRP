<template>
  <DealerLayout>
    <div class="max-w-4xl mx-auto px-4 py-6">
      <!-- Tabs -->
      <div class="mb-6">
        <div class="flex space-x-4 border-b">
          <button
            :class="['py-2 px-4 text-sm font-medium', activeTab === 'hours' ? 'border-b-2 border-blue-600 text-gray-700' : 'text-gray-500 hover:text-gray-700']"
            @click="activeTab = 'hours'">
            Working Hours
          </button>
          <button
            :class="['py-2 px-4 text-sm font-medium', activeTab === 'holidays' ? 'border-b-2 border-blue-600 text-gray-700' : 'text-gray-500 hover:text-gray-700']"
            @click="activeTab = 'holidays'">
            Holidays
          </button>
        </div>
      </div>

      <!-- Working Hours Tab -->
      <div v-if="activeTab === 'hours'" class="bg-white border shadow-lg rounded-xl overflow-hidden">
        <div class="bg-blue-900 px-6 py-4">
          <h4 class="text-white text-lg font-semibold">Set Your Working Hours</h4>
        </div>
        <div class="p-6">
          <form @submit.prevent="addWorkingHours" class="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
            <div>
              <label for="wh-start" class="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
              <input id="wh-start" v-model="workingHours.start" type="time" required
                class="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label for="wh-end" class="block text-sm font-medium text-gray-700 mb-1">End Time</label>
              <input id="wh-end" v-model="workingHours.end" type="time" required
                class="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div class="sm:col-span-3 text-right">
              <BaseButton type="submit" variant="primary" :loading="isSavingWorkingHours">
                {{ isSavingWorkingHours ? 'Saving...' : 'Add Working Hour' }}
              </BaseButton>
            </div>
          </form>
        </div>
      </div>

      <!-- Holidays Tab -->
      <div v-if="activeTab === 'holidays'" class="bg-white border shadow-lg rounded-2xl overflow-hidden">
        <div class="bg-blue-900 px-6 py-4">
          <h4 class="text-gray-100 text-lg font-semibold">Add Holidays</h4>
        </div>
        <div class="p-6">
          <form @submit.prevent="addHoliday" class="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
            <div>
              <label for="holiday-date" class="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input id="holiday-date" v-model="holiday.date" type="date" required
                :min="new Date().toISOString().split('T')[0]"
                class="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div class="sm:col-span-2">
              <label for="holiday-title" class="block text-sm font-medium text-gray-700 mb-1">Holiday Title</label>
              <input id="holiday-title" v-model="holiday.title" type="text" required
                class="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                placeholder="Holiday title" />
            </div>
            <div class="sm:col-span-3 text-right">
              <BaseButton type="submit" variant="primary" :loading="isSavingHoliday">
                {{ isSavingHoliday ? 'Saving...' : 'Add Holiday' }}
              </BaseButton>
            </div>
          </form>

          <div v-if="savedHolidays.length > 0" class="mt-6">
            <h5 class="text-sm font-semibold text-gray-800 mb-3">Holidays</h5>
            <ul class="space-y-2">
              <li v-for="(h, index) in savedHolidays" :key="index"
                class="flex justify-between items-center bg-gray-50 p-2 rounded-xl border border-gray-200">
                <div>
                  <span class="block text-sm font-medium text-gray-900">{{ h.title }}</span>
                  <span class="text-xs text-gray-500">{{ $formatDate(h.date) }}</span>
                </div>
                <button @click="removeHoliday(index)" class="text-red-500 hover:text-red-700 text-sm font-medium"
                  :disabled="isDeletingHoliday">
                  Remove
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </DealerLayout>
</template>

<script>
import DealerLayout from '@/layout/DealerLayout.vue';
import BaseButton from '@/components/BaseButton.vue';
import { useFetchData } from '@/composables/useFetchData';

export default {
  name: 'DealerSettings',
  components: {
    DealerLayout,
    BaseButton,
  },

  data() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const defaultDate = tomorrow.toISOString().split('T')[0];

    return {
      activeTab: 'hours', // <-- Added for tab switching

      // Working Hours
      workingHours: {},
      savedWorkingHours: [],
      isSavingWorkingHours: false,
      isDeletingWorkingHours: false,

      // Holidays
      holiday: {
        date: defaultDate,
        title: ''
      },
      savedHolidays: [],
      isSavingHoliday: false,
      isDeletingHoliday: false
    };
  },

  mounted() {
    this.fetchSettings();
  },

  methods: {
    async addWorkingHours() {
      try {
        this.isSavingWorkingHours = true;
        const { data, fetchData } = useFetchData(`${this.$apiBase}/dealer/working-hours`);
        await fetchData({
          method: 'POST',
          body: this.workingHours,
          headers: { 'Content-Type': 'application/json' }
        });

        if (data.value?.status === true && data.value.data) {
          this.savedWorkingHours.push({
            start: data.value.data.start,
            end: data.value.data.end
          });
        }

        this.$toast.success('Working hours added successfully!');
      } catch (error) {
        console.error('Error saving working hours:', error);
        this.$toast.error('Failed to save working hours. Please try again.');
      } finally {
        this.isSavingWorkingHours = false;
      }
    },

    async addHoliday() {
      try {
        this.isSavingHoliday = true;
        const { data, fetchData } = useFetchData(`${this.$apiBase}/dealer/holidays`);
        await fetchData({
          method: 'POST',
          body: this.holiday,
          headers: { 'Content-Type': 'application/json' }
        });

        if (data.value?.status === true) {
          if (data.value.data === 'exist') {
            this.$toast.error('Holiday already exists for this dealer');
            return;
          }
        }

        if (data.value?.status === true && data.value.data) {
          this.savedHolidays.push({ ...this.holiday });
        }

        // Reset form
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        this.holiday = {
          date: tomorrow.toISOString().split('T')[0],
          title: ''
        };

        this.$toast.success('Holiday added successfully!');
      } catch (error) {
        console.error('Error saving holiday:', error);
        this.$toast.error('Failed to save holiday. Please try again.');
      } finally {
        this.isSavingHoliday = false;
      }
    },

    async removeHoliday(index) {
      try {
        this.isDeletingHoliday = true;
        const { data, fetchData } = useFetchData(`${this.$apiBase}/dealer/remove-holiday`);
        await fetchData({
          method: 'POST',
          body: {
            id: this.savedHolidays[index]
          },
        });

        if (data.value.data === 'past') {
          this.$toast.error('Holiday already passed');
          return;
        }

        this.savedHolidays.splice(index, 1);
        this.$toast.success('Holiday removed successfully!');
      } catch (error) {
        console.error('Error removing holiday:', error);
        this.$toast.error('Failed to remove holiday. Please try again.');
      } finally {
        this.isDeletingHoliday = false;
      }
    },

    async fetchSettings() {
      try {
        // Fetch working hours
        const { data: workingHoursData, fetchData: fetchWorkingHours } = useFetchData(`${this.$apiBase}/dealer/get-working-hours`);
        await fetchWorkingHours();

        if (workingHoursData?.value?.data) {
          this.workingHours = {
            start: workingHoursData.value.data.start.slice(0, 5),
            end: workingHoursData.value.data.end.slice(0, 5),
          };
        }

        // Fetch holidays
        const { data: holidaysData, fetchData: fetchHolidays } = useFetchData(`${this.$apiBase}/dealer/get-holidays`);
        await fetchHolidays();

        if (holidaysData?.value?.data) {
          this.savedHolidays = holidaysData.value.data;
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
        this.$toast.error('Failed to load settings. Please refresh the page.');
      }
    }
  }
};
</script>

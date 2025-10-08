<template>
  <AdminLayout>
    <GlobalLoader v-if="isLoading" />

    <div class="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <div class="p-4">
        <!-- <div v-if="isLoading">Loading dealers...</div> -->
        <div class="flex flex-col">
          <h2 class="text-xl font-semibold mb-4">Dealer Overdraft Settings</h2>

          <button
            class="mb-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 ml-auto"
            @click="saveOverdraftSettings"
            :disabled="isSaving"
          >
            {{ isSaving ? "Saving..." : "Save" }}
          </button>
        </div>

        <div class="overflow-x-auto mx-auto rounded-lg shadow-sm">
          <div
            class="overflow-x-auto rounded-lg border border-gray-200 shadow-sm"
          >
            <table class="min-w-full table-auto text-sm text-left">
              <thead
                class="bg-blue-50 text-gray-700 uppercase text-xs font-semibold tracking-wide"
              >
                <tr>
                  <th class="px-4 py-3 border">Name</th>
                  <th class="px-4 py-3 border">Phone</th>
                  <th class="px-4 py-3 border">User Code</th>
                  <th class="px-4 py-3 border">Overdraft</th>
                  <th class="px-4 py-3 border">Limit (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200 bg-white">
                <tr
                  v-for="dealer in formDealers"
                  :key="dealer.id"
                  class="hover:bg-yellow-50 transition-colors"
                >
                  <td class="px-4 py-3 border">{{ dealer.name }}</td>
                  <td class="px-4 py-3 border">{{ dealer.phone }}</td>
                  <td class="px-4 py-3 border">{{ dealer.user_code }}</td>
                  <td class="px-4 py-3 border">
                    <select
                      v-model="dealer.overdraft_enabled"
                      class="border rounded px-2 py-1 w-full focus:outline-none focus:ring focus:border-blue-300"
                    >
                      <option :value="1">Active</option>
                      <option :value="0">Inactive</option>
                    </select>
                  </td>
                  <td class="px-4 py-3">
                    <input
                      type="number"
                      step="0.01"
                      class="border rounded px-2 py-1 w-full focus:outline-none focus:ring focus:border-blue-300"
                      v-model.number="dealer.overdraft_limit"
                      :disabled="!dealer.overdraft_enabled"
                    />
                  </td>
                </tr>
                <tr v-if="formDealers.length === 0">
                  <td
                    colspan="5"
                    class="px-4 py-6 text-center text-sm text-gray-500"
                  >
                    No dealers found.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Pagination -->
        <div class="mt-4 flex justify-between items-center">
          <div class="text-sm text-gray-600">
            Showing
            {{ (pagination.current_page - 1) * pagination.per_page + 1 }} to
            {{
              Math.min(
                pagination.current_page * pagination.per_page,
                pagination.total
              )
            }}
            of {{ pagination.total }} entries
          </div>
          <Pagination
            :currentPage="pagination.current_page"
            :lastPage="pagination.last_page"
            @change-page="goToPage"
          />
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import Pagination from "@/components/Pagination.vue";
import GlobalLoader from "@/components/GlobalLoader.vue";
import BaseButton from "@/components/BaseButton.vue";

export default {
  name: "AdminOverdraft",
  components: {
    AdminLayout,
    Pagination,
  },
  data() {
    return {
      formDealers: [],
      isSaving: false,
      isLoading: false,
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
      },
    };
  },
  created() {
    this.fetchDealers();
  },
  methods: {
    async fetchDealers(page = 1) {
      this.isLoading = true;
      let params = [];
      params.push(`page=${page}`);
      params.push(`per_page=${this.pagination.per_page}`);
      const query = params.length ? `?${params.join("&")}` : "";
      const { data, fetchData } = useFetchData(
        `${this.$apiBase}/fetch-dealers${query}`
      );
      await fetchData();

      if (data.value && data.value.status) {
        this.formDealers = data.value.data.data || [];
        this.pagination = {
          current_page: data.value.data.current_page || 1,
          last_page: data.value.data.last_page || 1,
          per_page: data.value.data.per_page || 10,
          total: data.value.data.total || 0,
        };
      } else {
        this.$toast.error("Failed to fetch Dealers");
        this.formDealers = [];
      }

      this.isLoading = false;
    },

    async saveOverdraftSettings() {
      this.isSaving = true;
      const { data, fetchData, isLoading } = useFetchData(
        `${this.$apiBase}/save-overdraft-settings`
      );
      await fetchData({ body: this.formDealers });
      if (data.value.status) {
        this.$toast.success("Overdraft settings saved successfully");
        this.fetchDealers();
      } else {
        this.$toast.error("Failed to save Overdraft settings");
      }
      this.isSaving = false;
    },

    async goToPage(page) {
      if (
        page < 1 ||
        page > this.pagination.last_page ||
        page === this.pagination.current_page
      ) {
        return;
      }
      await this.fetchDealers(page);
    },
  },
};
</script>

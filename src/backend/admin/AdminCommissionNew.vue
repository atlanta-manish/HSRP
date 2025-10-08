<template>
  <AdminLayout>
    <GlobalLoader v-if="loading" message="Loading..." />

    <div class="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <!-- Header -->
      <div class="flex flex-col gap-4 mb-6">
        <h2 class="text-xl font-bold text-gray-800">Commission Management</h2>

        <!-- Filters + Actions -->
        <div
          class="flex flex-col md:flex-row items-end gap-4 w-full bg-gray-100 p-6 rounded"
        >
          <div class="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <BaseSelect
              v-model="filters.state_id"
              :options="stateOptions"
              label="Filter by State"
              placeholder="Select State"
              class="md:w-56"
            />

            <BaseSelect
              v-model="filters.oem_id"
              :options="oemOptions"
              label="Filter by OEM"
              placeholder="Select OEM"
              class="md:w-56"
            />

            <div class="mt-7 flex gap-3">
              <BaseButton
                @click="getCommissions"
                variant="primary"
                class="text-sm px-4 py-2"
                >Search</BaseButton
              >
              <BaseButton
                @click="resetFilters"
                variant="gray"
                class="text-sm px-4 py-2"
                >Reset</BaseButton
              >
            </div>
          </div>

          <BaseButton
            @click="toggleForm"
            variant="primary"
            class="w-full md:w-auto text-sm px-4 py-2"
          >
            {{ showForm ? "Hide Form" : "Add New Commission" }}
          </BaseButton>
        </div>
      </div>

      <!-- Add / Edit Form -->
      <div
        v-if="showForm"
        class="max-w-5xl mx-auto p-6 border rounded-lg shadow-sm"
      >
        <h3 class="text-lg font-semibold mb-4 text-gray-700">
          {{ editingItem ? "Edit Commission" : "Add Commission" }}
        </h3>

        <form @submit.prevent="handleFormSubmit" class="grid gap-4 text-sm">
          <BaseSelect
            v-model="form.state_id"
            :options="stateOptions"
            label="State"
            placeholder="Select State"
            required
          />
          <BaseSelect
            v-model="form.oem_id"
            :options="oemOptions"
            label="OEM"
            placeholder="Select OEM"
            required
          />

          <BaseInput
            v-model.number="form.dealer_commission_percent"
            label="Dealer Commission (%)"
            type="number"
            min="0"
            max="100"
            step="0.01"
            placeholder="Enter %"
            required
          />

          <div class="grid md:grid-cols-2 gap-4">
            <BaseInput
              v-model="form.effective_from"
              type="date"
              label="Effective From"
              required
            />
            <BaseInput
              v-model="form.effective_to"
              type="date"
              label="Effective To"
            />
          </div>

          <BaseSelect
            v-model="form.is_active"
            :options="statusOptions"
            label="Status"
            required
          />

          <BaseInput
            v-model="form.description"
            label="Description"
            type="text"
          />

          <div class="pt-4 flex gap-4">
            <BaseButton type="submit" :disabled="isSaving" class="w-full">
              <span v-if="isSaving"
                ><i class="fas fa-spinner fa-spin mr-2" />Saving...</span
              >
              <span v-else>{{ editingItem ? "Update" : "Save" }}</span>
            </BaseButton>
            <BaseButton
              @click="cancelEdit"
              variant="gray"
              type="button"
              class="w-full"
              >Cancel</BaseButton
            >
          </div>
        </form>
      </div>

      <!-- Commissions Table -->
      <div v-else class="mt-6 overflow-x-auto rounded-lg shadow bg-white">
        <table class="min-w-full table-auto text-sm">
          <thead
            class="bg-blue-50 text-gray-700 text-xs uppercase font-semibold"
          >
            <tr>
              <th class="px-4 py-3 text-left border">State</th>
              <th class="px-4 py-3 text-left border">OEM</th>
              <th class="px-4 py-3 text-left border">Dealer (%)</th>
              <th class="px-4 py-3 text-left border">Effective From</th>
              <th class="px-4 py-3 text-left border">Effective To</th>
              <th class="px-4 py-3 text-left border">Status</th>
              <th class="px-4 py-3 text-left border">Description</th>
              <th class="px-4 py-3 text-right border">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr
              v-for="c in commissions"
              :key="c.id"
              class="hover:bg-yellow-50 transition-colors"
            >
              <td class="px-4 py-3">
                {{ stateOptions[c.state_id] || c.state_id }}
              </td>
              <td class="px-4 py-3 border">
                {{ oemOptions[c.oem_id] || c.oem_id }}
              </td>
              <td class="px-4 py-3">{{ c.dealer_commission_percent }}%</td>
              <td class="px-4 py-3">{{ c.effective_from }}</td>
              <td class="px-4 py-3 border">{{ c.effective_to || "—" }}</td>
              <td class="px-4 py-3 border">
                <span :class="c.is_active ? 'text-green-600' : 'text-red-600'">
                  {{ c.is_active ? "Active" : "Inactive" }}
                </span>
              </td>
              <td class="px-4 py-3 border">{{ c.description || "—" }}</td>
              <td class="px-4 py-3 border text-right">
                <BaseButton
                  variant="link"
                  class="text-blue-600"
                  @click="editCommission(c)"
                  >Edit</BaseButton
                >
              </td>
            </tr>
            <tr v-if="!commissions.length">
              <td
                colspan="8"
                class="px-4 py-6 text-center text-sm text-gray-500"
              >
                No commissions found. Click
                <strong>'Add New Commission'</strong> to get started.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from "@/layout/AdminLayout.vue";
import GlobalLoader from "@/components/GlobalLoader.vue";
import BaseSelect from "@/components/BaseSelect.vue";
import BaseInput from "@/components/BaseInput.vue";
import BaseButton from "@/components/BaseButton.vue";
import Pagination from "@/components/Pagination.vue";
import { useFetchData } from "@/composables/useFetchData";

export default {
  components: {
    AdminLayout,
    GlobalLoader,
    BaseSelect,
    BaseInput,
    BaseButton,
    Pagination,
  },
  data() {
    return {
      loading: false,
      showForm: false,
      isSaving: false,
      editingItem: null,
      // dropdown data maps id ⇒ name for quick lookup
      stateOptions: {},
      oemOptions: {},
      statusOptions: { 1: "Active", 0: "Inactive" },
      // list & filters
      commissions: [],
      filters: { state_id: null, oem_id: null },
      // form data (mirrors backend)
      form: {
        id: null,
        state_id: null,
        oem_id: null,
        dealer_commission_percent: 0,
        effective_from: "",
        effective_to: "",
        is_active: 1,
        description: "",
      },
    };
  },
  mounted() {
    this.fetchStates();
    this.fetchOems();
    this.getCommissions();
  },
  methods: {
    /* ---------- UI helpers ---------- */
    toggleForm() {
      this.showForm = !this.showForm;
      if (!this.showForm) {
        this.cancelEdit();
      }
    },
    resetFilters() {
      this.filters.state_id = null;
      this.filters.oem_id = null;
      this.getCommissions();
    },

    /* ---------- API ---------- */
    async fetchStates() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/get-states`);
      await fetchData();
      if (data.value?.status) {
        this.stateOptions = Object.fromEntries(
          data.value.data.map((s) => [s.id, s.name])
        );
      }
    },
    async fetchOems() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/get-oem`);
      await fetchData();
      if (data.value?.success) {
        const arr = Array.isArray(data.value.data)
          ? data.value.data
          : [data.value.data];
        this.oemOptions = Object.fromEntries(arr.map((o) => [o.id, o.name]));
      }
    },
    async getCommissions() {
      this.loading = true;
      try {
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/admin/get-commission`
        );
        await fetchData({ body: { ...this.filters } });
        if (data.value?.status) {
          this.commissions = data.value.data;
        }
      } finally {
        this.loading = false;
      }
    },
    async handleFormSubmit() {
      if (
        this.form.dealer_commission_percent < 0 ||
        this.form.dealer_commission_percent > 100
      ) {
        this.$toast.error("Dealer commission must be between 0-100");
        return;
      }
      this.isSaving = true;
      try {
        if (this.editingItem) {
          await this.updateCommission();
        } else {
          await this.createCommission();
        }
      } finally {
        this.isSaving = false;
      }
    },
    async createCommission() {
      const { data, fetchData, error } = useFetchData(
        `${this.$apiBase}/admin/add-commission`
      );
      await fetchData({ body: { ...this.form } });
      if (data.value?.status) {
        this.$toast.success("Commission created");
        this.showForm = false;
        this.getCommissions();
      } else {
        this.$toast.error(error.value?.message || "Failed to create");
      }
    },
    async updateCommission() {
      const { data, fetchData, error } = useFetchData(
        `${this.$apiBase}/admin/update-commission/${this.form.id}`
      );
      await fetchData({ body: { ...this.form } });
      if (data.value?.status) {
        this.$toast.success("Commission updated");
        this.showForm = false;
        this.getCommissions();
      } else {
        this.$toast.error(error.value?.message || "Failed to update");
      }
    },
    /* ---------- Row actions ---------- */
    editCommission(item) {
      this.editingItem = item;
      this.form = { ...item };
      this.showForm = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    cancelEdit() {
      this.editingItem = null;
      this.form = {
        id: null,
        state_id: null,
        oem_id: null,
        dealer_commission_percent: 0,
        effective_from: "",
        effective_to: "",
        is_active: 1,
        description: "",
      };
    },
  },
};
</script>

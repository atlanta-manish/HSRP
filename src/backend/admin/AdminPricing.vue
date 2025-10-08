<template>
  <AdminLayout>
    <GlobalLoader v-if="isLoading" message="Loading pricing data..." />

    <div class="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <!-- Toggle Button and State Filter -->
      <div class="flex flex-col gap-4 mb-6">
        <h2 class="text-xl font-bold text-gray-800">HSRP Price Management</h2>

        <div
          class="flex flex-col md:flex-row items-end gap-4 w-full bg-gray-100 p-6 rounded-md"
          style="box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1)"
        >
          <!-- Filters & Action Buttons -->
          <div
            class="flex flex-col md:flex-row justify-between items-end w-full gap-4"
          >
            <!-- Filters Section -->
            <div class="flex flex-col md:flex-row gap-4 w-full md:w-auto grow">
              <div>
                <BaseSelect
                  v-model="selectedState"
                  :options="states"
                  label="Filter by State"
                  placeholder="Select State"
                  id="state-filter"
                />
              </div>

              <div>
                <BaseSelect
                  v-model="selectedMode"
                  :options="modeOptions"
                  label="Filter by Delivery Mode"
                  placeholder="Select Delivery Mode"
                  id="mode-filter"
                />
              </div>

              <!-- Button Group -->
              <div class="mt-7 flex gap-3">
                <BaseButton
                  @click="filterByState"
                  type="button"
                  variant="primary"
                  class="w-full md:w-auto text-sm px-4 py-2"
                >
                  Search
                </BaseButton>

                <BaseButton
                  @click="reset"
                  type="button"
                  variant="gray"
                  class="w-full md:w-auto text-sm px-4 py-2"
                >
                  Reset
                </BaseButton>
              </div>
            </div>

            <!-- Toggle Form Button -->
            <div>
              <BaseButton
                @click="toggleForm"
                type="button"
                class="w-full md:w-auto"
              >
                {{
                  showForm
                    ? editingItem
                      ? "Back to List"
                      : "View Pricing List"
                    : "Add New Pricing"
                }}
              </BaseButton>
            </div>
          </div>
        </div>
      </div>

      <div v-if="showForm" class="max-w-5xl mx-auto p-6 rounded-lg shadow-sm">
        <h3 class="text-lg font-semibold mb-4 text-gray-700">
          {{ editingItem ? "Edit Pricing" : "Add New Pricing" }}
        </h3>

        <!-- Form Section -->
        <form
          @submit.prevent="handleFormSubmit"
          class="grid gap-4 md:grid-cols-2 text-sm"
        >
          <div>
            <label for="state" class="block font-medium text-gray-700 mb-1"
              >State</label
            >
            <select
              v-model="pricing.state_id"
              id="state"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            >
              <option value="" disabled>Select State</option>
              <option v-for="(name, id) in states" :key="id" :value="id">
                {{ name }}
              </option>
            </select>
          </div>

          <BaseSelect
            v-model="pricing.delivery_mode"
            id="deliveryMode"
            label="Delivery Mode"
            :options="deliveryModes"
            placeholder="Select Delivery Mode"
            required
          />

          <BaseSelect
            v-model="pricing.vehicle_type"
            id="vehicleType"
            label="Vehicle Type"
            :options="vehicleTypes"
            placeholder="Select Vehicle Type"
            required
          />

          <BaseSelect
            v-model="pricing.oem_id"
            id="oem"
            label="OEM"
            :options="OemOptions"
            placeholder="Select OEM"
            required
          />

          <BaseSelect
            v-model="pricing.issue_type"
            id="issueType"
            label="Issue Type"
            :options="issueType"
            placeholder="Select Issue Type"
            required
          />

          <BaseSelect
            v-model="pricing.vehicle_category"
            id="vehicleCategory"
            label="Vehicle Category"
            :options="vehicleCategories"
            placeholder="Select Category"
          />

          <BaseSelect
            v-model="pricing.fuel_type"
            id="fuelType"
            label="Fuel Type"
            :options="fuelTypes"
            placeholder="Select Fuel Type"
          />

          <BaseSelect
            v-model="pricing.plate_type"
            id="plateType"
            label="Plate Type"
            :options="plateTypes"
            placeholder="Select Plate Type"
          />

          <BaseSelect
            v-model="pricing.vehicle_class"
            id="vehicleClass"
            label="Vehicle Class"
            :options="vehicleClasses"
            placeholder="Select Class"
          />

          <BaseInput
            v-model.number="pricing.base_charge"
            id="baseCharge"
            label="Base Charge (INR)"
            type="number"
            :min="0"
            :step="0.01"
            placeholder="Enter base charge"
            required
          />

          <BaseInput
            v-model.number="pricing.gst"
            id="gstCharge"
            label="GST Charge (INR)"
            type="number"
            :min="0"
            :step="0.01"
            placeholder="Enter GST charge"
            required
          />

          <div v-if="pricing.delivery_mode === 'home'">
            <BaseInput
              v-model.number="pricing.delivery_charge"
              id="deliveryCharge"
              label="Delivery Charge (INR)"
              type="number"
              :min="0"
              :step="0.01"
              placeholder="Enter delivery charge"
              required
            />
          </div>

          <div class="md:col-span-2 pt-1 m-auto flex gap-4">
            <BaseButton type="submit" :disabled="isSaving" class="w-full">
              <span v-if="isSaving"
                ><i class="fas fa-spinner fa-spin mr-2"></i>Saving...</span
              >
              <span v-else>{{ editingItem ? "Update" : "Save" }}</span>
            </BaseButton>

            <BaseButton variant="gray" v-if="editingItem" @click="cancelEdit">
              Cancel
            </BaseButton>
          </div>
        </form>
      </div>

      <!-- Pricing Table List -->
      <div v-else class="overflow-x-auto mx-auto rounded-lg shadow-sm">
        <div
          class="overflow-x-auto rounded-lg border border-gray-200 shadow-sm"
        >
          <table class="min-w-full table-auto text-sm text-left">
            <thead
              class="bg-blue-50 text-gray-700 uppercase text-xs font-semibold tracking-wide"
            >
              <tr>
                <th class="px-4 py-3 border">Delivery Mode</th>
                <th class="px-4 py-3 border">Plate Type</th>
                <th class="px-4 py-3 border">State</th>
                <th class="px-4 py-3 border">OEM</th>
                <th class="px-4 py-3 border">Issue Type</th>
                <th class="px-4 py-3 border">Vehicle Type</th>
                <th class="px-4 py-3 border">Vehicle Category</th>
                <th class="px-4 py-3 border">Fuel Type</th>
                <th class="px-4 py-3 border">Vehicle Class</th>
                <th class="px-4 py-3 border">Base Charge (₹)</th>
                <th class="px-4 py-3 border">Delivery Charge (₹)</th>
                <th class="px-4 py-3 border">GST (₹)</th>
                <th class="px-4 py-3 border">Total Charge (₹)</th>
                <th class="px-4 py-3 border text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 bg-white">
              <tr
                v-for="(item, index) in pricingList"
                :key="index"
                class="hover:bg-yellow-50 transition-colors"
              >
                <td class="px-4 py-3 border">
                  {{
                    item.delivery_mode === "fitment_center"
                      ? "Fitment Center"
                      : "Home Delivery"
                  }}
                </td>
                <td class="px-4 py-3 border">
                  {{ $capitalize(item.plate_type) }}
                </td>
                <td class="px-4 py-3 border">{{ states[item.state_id] }}</td>
                <td class="px-4 py-3 border">{{ OemOptions[item.oem_id] }}</td>
                <td class="px-4 py-3 border">
                  {{ $capitalize(item.issue_type) }}
                </td>
                <td class="px-4 py-3 border">{{ item.vehicle_type }}</td>
                <td class="px-4 py-3 border">
                  {{ $capitalize(item.vehicle_category) }}
                </td>
                <td class="px-4 py-3 border">
                  {{ $capitalize(item.fuel_type) }}
                </td>
                <td class="px-4 py-3 border">
                  {{ $capitalize(item.vehicle_class) }}
                </td>
                <td class="px-4 py-3 border">
                  {{ formatCurrency(item.base_charge) }}
                </td>
                <td class="px-4 py-3 border">
                  {{ formatCurrency(item.delivery_charge) }}
                </td>
                <td class="px-4 py-3 border">{{ formatCurrency(item.gst) }}</td>
                <td class="px-4 py-3 border font-semibold text-gray-900">
                  {{ formatCurrency(item.total_charge) }}
                </td>
                <td class="px-4 py-3 border text-right">
                  <button
                    @click="editPricing(item)"
                    class="text-blue-600 hover:text-blue-800 transition-colors p-1"
                  >
                    <PencilSquareIcon class="w-5 h-5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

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
import Pagination from "@/components/Pagination.vue";
import GlobalLoader from "@/components/GlobalLoader.vue";
import { useFetchData } from "@/composables/useFetchData";
import BaseButton from "@/components/BaseButton.vue";
import BaseSelect from "@/components/BaseSelect.vue";
import BaseInput from "@/components/BaseInput.vue";
import { PencilSquareIcon } from "@heroicons/vue/24/outline";
export default {
  name: "AdminPricing",
  components: {
    AdminLayout,
    Pagination,
    GlobalLoader,
    BaseButton,
    BaseSelect,
    BaseInput,
    PencilSquareIcon,
  },
  data() {
    return {
      isLoading: false,
      selectedMode: "",
      modeOptions: {
        fitment_center: "Fitment Center",
        home: "Home",
      },
      OemOptions: {},
      showForm: false,
      editingItem: null,
      isSaving: false,
      pricingList: [],
      selectedState: "",
      states: {},
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 5,
        total: 0,
      },
      pricing: {
        id: null,
        state: "",
        delivery_mode: "",
        vehicle_type: "",
        vehicle_category: "",
        vehicle_class: "",
        fuel_type: "",
        plate_type: "",
        base_charge: null,
        gst: null,
        delivery_charge: null,
      },
      deliveryModes: {
        home: "Home Delivery",
        fitment_center: "Fitment Center",
      },
      issueType: {
        new: "New",
        old: "Old",
      },
      vehicleTypes: {
        "2w": "2 Wheeler",
        "3w": "3 Wheeler",
        "4w": "4 Wheeler",
      },
      vehicleCategories: {
        car: "Car",
        bus: "Bus",
        bike: "Bike",
        truck: "Truck",
        scooter: "Scooter",
      },
      fuelTypes: {
        petrol: "Petrol",
        diesel: "Diesel",
        electric: "Electric",
        cng: "CNG",
      },
      plateTypes: {
        front: "Front",
        back: "Back",
        both: "Both",
        color_sticker: "Color Sticker",
      },
      vehicleClasses: {
        mcwog: "MCWOG (Motorcycle Without Gear)",
        mcwg: "MCWG (Motorcycle With Gear)",
        "3w": "Three-Wheeler",
        lmv: "LMV (Light Motor Vehicle)",
        "lmv-nt": "LMV-NT (Non-Transport)",
        "lmv-transport": "LMV (Transport)",
        mcv: "MCV",
        hcv: "HCV",
        htv: "HTV",
        hpmv: "HPMV",
        "goods-carrier": "Goods Carrier",
        "passenger-bus": "Passenger Bus",
        "ev-2w": "Electric 2W",
        "ev-3w": "Electric 3W",
        "ev-4w": "Electric 4W",
        "ev-commercial": "Electric Commercial",
        tractor: "Tractor",
        "e-rickshaw": "E-Rickshaw",
        quadricycle: "Quadricycle",
        construction: "Construction Equipment",
      },
    };
  },
  methods: {
    toggleForm() {
      if (this.editingItem) {
        this.cancelEdit();
      } else {
        this.showForm = !this.showForm;
      }
    },

    async fetchOem() {
      const { data, fetchData } = useFetchData(`${this.$apiBase}/get-oem`);
      await fetchData();

      if (data.value && data.value.status) {
        const formatted = {};
        // console.log(data.value.data,"<- oem")
        data.value.data.forEach((oem) => {
          formatted[oem.id] = `${oem.name} (${oem.user_code})`;
        });
        this.OemOptions = formatted;
      }
    },
    filterByState() {
      // Reset to first page when applying a new filter
      this.pagination.current_page = 1;
      // Call getPricing which will use the current selectedState
      this.getPricing();
    },

    reset() {
      this.selectedState = "";
      this.selectedMode = "";
      this.search = "";
      this.filterByState();
    },

    goToPage(page) {
      if (page >= 1 && page <= this.pagination.last_page) {
        this.pagination.current_page = page;
        // Pass the selected state when changing pages to maintain the filter
        this.getPricing(this.selectedState || null);
      }
    },

    editPricing(item) {
      this.editingItem = { ...item };
      this.pricing = {
        id: item.id,
        state_id: item.state_id,
        delivery_mode: item.delivery_mode,
        vehicle_type: item.vehicle_type,
        vehicle_category: item.vehicle_category,
        vehicle_class: item.vehicle_class,
        fuel_type: item.fuel_type,
        plate_type: item.plate_type,
        base_charge: item.base_charge,
        oem_id: item.oem_id,
        issue_type: item.issue_type,
        gst: item.gst,
        delivery_charge: item.delivery_charge,
      };
      this.showForm = true;
    },

    cancelEdit() {
      this.editingItem = null;
      this.resetForm();
      this.showForm = false;
    },

    async handleFormSubmit() {
      if (this.editingItem) {
        await this.updatePricing();
      } else {
        await this.savePricing();
      }
    },

    async savePricing() {
      this.isSaving = true;
      try {
        const { data, fetchData, error } = useFetchData(
          `${this.$apiBase}/admin/save-pricing`
        );
        await fetchData({
          method: "POST",
          body: {
            ...this.pricing,
            gst: Number(this.pricing.gst),
            delivery_charge: Number(this.pricing.delivery_charge),
          },
        });

        if (data?.value?.status) {
          this.showSuccess("Pricing saved successfully!");
          this.resetForm();
          this.getPricing();
          this.showForm = false;
        } else {
          this.showError(error?.value || "Failed to save pricing.");
        }
      } catch (err) {
        this.showError("Error occurred while saving pricing.");
        console.error(err);
      } finally {
        this.isSaving = false;
      }
    },

    async updatePricing() {
      this.isSaving = true;
      try {
        // Explicitly include the id in the payload
        const payload = {
          id: this.pricing.id, // Ensure id is present
          ...this.pricing,
        };

        // Optional: Check in console that id is present
        console.log("Payload being sent:", {
          id: this.pricing.id,
          ...this.pricing,
        });

        const { data, fetchData, error } = useFetchData(
          `${this.$apiBase}/admin/update-pricing`
        );
        await fetchData({
          method: "POST",
          body: payload,
        });

        if (data?.value?.status) {
          this.showSuccess("Pricing updated successfully!");
          this.editingItem = null;
          this.resetForm();
          this.getPricing();
          this.showForm = false;
        } else {
          this.showError(
            error?.value || data?.value?.message || "Update failed."
          );
        }
      } catch (err) {
        this.showError("Error occurred while updating pricing.");
        console.error(err);
      } finally {
        this.isSaving = false;
      }
    },

    resetForm() {
      this.pricing = {
        id: null,
        state_id: "",
        delivery_mode: "",
        vehicle_type: "",
        vehicle_category: "",
        vehicle_class: "",
        fuel_type: "",
        plate_type: "",
        base_charge: null,
        gst: null,
        delivery_charge: null,
      };
    },

    async fetchStates() {
      this.loading = true;
      try {
        const { data, fetchData, error } = useFetchData(
          `${this.$apiBase}/get-states`
        );
        await fetchData({ method: "POST" });

        if (data?.value?.status && Array.isArray(data.value.data)) {
          this.states = Object.fromEntries(
            data.value.data.map((item) => [item.id, item.name])
          );
        }

        if (error?.value) {
          this.showError(error.value);
        }
      } catch (err) {
        this.showError("Failed to load states. Please try again.");
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    async getPricing() {
      try {
        this.isLoading = true;
        const url = `${this.$apiBase}/admin/get-pricing?page=${this.pagination.current_page}&per_page=${this.pagination.per_page}`;
        const { data, fetchData, error } = useFetchData(url);

        // Create payload with state_id if selected
        const payload = {};
        if (this.selectedState) {
          payload.state_id = this.selectedState;
        }
        if (this.selectedMode) {
          payload.delivery_mode = this.selectedMode;
        }

        await fetchData({
          method: "POST",
          body: payload,
        });

        if (data?.value?.status) {
          if (Array.isArray(data.value.data?.data)) {
            this.pricingList = data.value.data.data;
          }
          if (data.value.data) {
            this.pagination = {
              current_page: data.value.data.current_page,
              last_page: data.value.data.last_page,
              per_page: data.value.data.per_page,
              total: data.value.data.total,
            };
          } else {
            this.pricingList = [];
            this.pagination = {
              current_page: 1,
              last_page: 1,
              per_page: 10,
              total: 0,
            };
          }
        }

        if (error?.value) {
          this.showError(error.value);
        }
      } catch (err) {
        this.showError("Failed to load pricing. Please try again.");
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    },

    showError(message) {
      this.$toast.error(message);
    },

    showSuccess(message) {
      this.$toast.success(message);
    },

    formatCurrency(amount) {
      if (amount === null || amount === undefined) return "0.00";
      return new Intl.NumberFormat("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    },
  },
  mounted() {
    this.fetchOem();
    this.fetchStates();
    this.getPricing(); // Initialize with no state filter
  },
};
</script>

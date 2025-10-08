<template>
<GlobalLoader v-if="isLoading" message="Loading ..." />
  <div v-else class="min-h-screen">
    <div class="max-w-6xl space-y-8 px-4 w-full min-w-[900px]">

      <!-- Header -->
      <div class="text-center">
        <h2 class="text-4xl font-extrabold tracking-tight drop-shadow-sm">
          Product Inventory
        </h2>
      </div>

      <!-- Add Stocks Toggle Button -->
      <div class="flex justify-start mb-2">
        <button @click="toggleAddStockRow"
          class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-md transition duration-300">
          {{ addStockRowOpen ? 'Cancel' : 'Add Stocks' }}
        </button>
      </div>

      <!-- Add Stocks Form OUTSIDE the table -->
      <div v-if="addStockRowOpen" class="bg-gray-100 rounded-xl shadow p-4 mb-4">
        <form @submit.prevent="submitAddStock" class="flex flex-wrap items-center gap-3">
          <label class="mr-2">SKU:</label>
          <select v-model="addStockForm.sku_id" class="border px-2 py-1 rounded mr-2 w-48">
            <option disabled value="">-- Select SKU --</option>
            <option v-for="sku in availableSkus" :key="sku.id" :value="sku.id">
              {{ sku.sku_code }} | {{ sku.description }}
            </option>
          </select>

          <label class="mr-2">Upload File:</label>
          <input type="file"
            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
            @change="handleFileUpload($event, addStockForm.sku_id, 'uploadedFileFirst')"
            class="border px-2 py-1 rounded mr-2 w-64" />

          <button type="submit" class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded font-semibold">
            Add Inventory
          </button>
          <button type="button" @click="addStockRowOpen = false"
            class="ml-2 bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded">
            Cancel
          </button>
          <span v-if="addStockError" class="text-red-600 ml-4">{{ addStockError }}</span>
        </form>

      </div>

      <!-- Table Section -->
      <div class="overflow-x-auto rounded-2xl shadow-xl bg-white/80 backdrop-blur-lg">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-gray-200 text-gray-700 uppercase tracking-wider text-xs font-semibold">
            <tr>
              <th class="px-3 py-3">SKU Code</th>
              <th class="px-3 py-3">Plate</th>
              <th class="px-3 py-3">Vehicle</th>
              <th class="px-3 py-3">Fuel</th>
              <th class="px-3 py-3">Color</th>
              <th class="px-3 py-3">Material</th>
              <th class="px-3 py-3">Size</th>
              <th class="px-3 py-3">Description</th>
              <th class="px-3 py-3">Quantity</th>
              <th class="px-3 py-3">Last Updated</th>
              <th class="px-6 py-3">Add Qty</th>
              <th class="px-6 py-3">Allocate</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-indigo-100">
            <!-- Inventory Rows -->
            <template v-for="entry in inventory" :key="entry.id">
              <tr class="hover:bg-indigo-50/70 transition duration-200">
                <td class="px-3 py-4 font-medium text-gray-800">{{ entry.sku?.sku_code }}</td>
                <td class="px-3 py-4 text-gray-700">{{ $capitalize(entry.sku?.plate_type) }}</td>
                <td class="px-3 py-4 text-gray-700">{{ entry.sku?.vehicle_type }}</td>
                <td class="px-3 py-4 text-gray-700">{{ $capitalize(entry.sku?.fuel_type) }}</td>
                <td class="px-3 py-4 text-gray-700">{{ $capitalize(entry.sku?.color) }}</td>
                <td class="px-3 py-4 text-gray-700">{{ entry.sku?.material }}</td>
                <td class="px-3 py-4 text-gray-700">{{ entry.sku?.size }}</td>
                <td class="px-3 py-4 text-gray-700">{{ entry.sku?.description }}</td>
                <td class="px-3 py-4">
                  <span :class="[
                    'px-3 py-1 rounded-full text-xs font-semibold shadow',
                    entry.quantity < 500 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-green-100 text-green-700'
                  ]">
                    {{ entry.quantity }}
                  </span>
                </td>
                <td class="px-3 py-4 text-gray-500">{{ $formatDate(entry.updated_at) }}</td>
                <td class="px-6 py-4">
                  <button @click="toggleAddQuantityRow(entry.id)"
                    class="bg-indigo-400 hover:bg-yellow-700 text-white px-2 py-0.5 rounded font-medium shadow-sm whitespace-nowrap">
                    Add Qty
                  </button>

                </td>
                <td class="px-6 py-4">
                  <button @click="toggleAllocateRow(entry.id)"
                    class="bg-green-600 hover:bg-green-700 text-white px-2 py-0.5 rounded font-medium shadow-sm">
                    Allocate
                  </button>
                </td>

              </tr>
              <!-- Inline Add Quantity Row -->
              <tr v-if="addQuantityRowOpen === entry.id">
                <td colspan="12" class="bg-yellow-50">
                  <div class="p-4">
                    <div class="flex items-center justify-between mb-3">
                      <h3 class="text-lg font-medium text-gray-900">Add Inventory (Current: {{ entry.quantity }})</h3>
                      <button type="button" @click="addQuantityRowOpen = null"
                        class="text-gray-500 hover:text-gray-700">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <form @submit.prevent="submitAddQuantity(entry)" class="space-y-4">
                      <!-- File Upload -->
                      <div class="flex flex-col">
                        <label class="block text-sm font-medium text-gray-700 mb-1">
                          Upload Inventory File (CSV/Excel)
                        </label>
                        <div class="mt-1 flex items-center">
                          <input type="file" ref="addQuantityFileInput"
                            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                            @change="(e) => handleAddQuantityFileUpload(e, entry.sku?.id)"
                            class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                        <p class="mt-1 text-xs text-gray-500">
                          Accepted formats: .csv, .xls, .xlsx
                        </p>
                        <div v-if="addQuantityParsedRows.length > 0" class="mt-2">
                          <span class="text-sm text-green-600">
                            {{ addQuantityParsedRows.length }} plate(s) ready to add
                          </span>
                        </div>
                      </div>

                      <!-- Action Buttons -->
                      <div class="flex items-center space-x-3 pt-2">
                        <button type="submit" :disabled="addQuantityParsedRows.length === 0"
                          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed">
                          Add {{ addQuantityParsedRows.length }} Plate(s)
                        </button>
                        <button type="button" @click="addQuantityRowOpen = null"
                          class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                          Cancel
                        </button>
                      </div>

                      <!-- Error Message -->
                      <div v-if="addQuantityError" class="mt-2 text-sm text-red-600">
                        {{ addQuantityError }}
                      </div>
                    </form>
                  </div>
                </td>
              </tr>
              <!-- Inline Allocate Row -->
              <tr v-if="allocateRowOpen === entry.id">
                <td colspan="12">

                  <div class="bg-white p-4 bg-gray-100">
                    <label class="py-4 font-medium text-gray-700 font-bold">Add SKU {{
                      entry.sku?.sku_code }} to the printer</label>
                    <div class="mt-1">
                      <form @submit.prevent="submitAllocate(entry)" class="flex flex-wrap items-end gap-4">

                        <!-- State -->
                        <div class="flex flex-col w-48">
                          <label for="state" class="text-sm font-medium text-gray-700 mb-1">State</label>
                          <select id="state" v-model="formData.state_id"
                            @change="() => { fetchZones(); formData.zone_id = ''; formData.printer_id = ''; printers = []; }"
                            class="p-2 border border-gray-300 rounded-md w-full">
                            <option value="">Select State</option>
                            <option v-for="option in states" :key="option.id" :value="option.id">
                              {{ option.name }}
                            </option>
                          </select>
                        </div>

                        <!--Zone -->
                        <div class="flex flex-col w-48">
                          <label for="zone" class="text-sm font-medium text-gray-700 mb-1">Zones</label>
                          <select id="zone" v-model="formData.zone_id"
                            @change="() => { fetchPrinters(); formData.printer_id = ''; }"
                            class="p-2 border border-gray-300 rounded-md w-full">
                            <option value="">Select Zone</option>
                            <option v-for="option in zones" :key="option.id" :value="option.id">
                              {{ option.name }}
                            </option>
                          </select>
                        </div>


                        <div class="w-full">
                          <label class="block text-sm font-medium text-gray-700 mb-2">Available Printers</label>

                          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div v-for="printer in printers" :key="printer.id"
                              @click="printer.status === 'active' ? formData.printer_id = printer.id : null"
                              class="border rounded-lg p-4 shadow transition duration-200 ease-in-out" :class="[
                                printer.status !== 'active' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md',
                                formData.printer_id === printer.id ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
                              ]">
                              <h3 class="text-lg font-semibold text-gray-800 mb-1">
                                {{ printer.name }}
                              </h3>
                              <p class="text-sm text-gray-600">📧 {{ printer.email }}</p>
                              <p class="text-sm text-gray-600">📞 {{ printer.phone }}</p>
                              <div v-if="printer.plate_inventories && printer.plate_inventories.length"
                                class="bg-indigo-100 rounded-xl p-2">
                                <p v-for="inv in printer.plate_inventories" :key="inv.id"
                                  class="text-sm text-gray-600 flex flex-row">
                                <p> SKU ID: {{ inv.sku.sku_code }} → Qty: {{ inv.quantity }}</p>
                                <p>Vehicle Type: {{ inv.sku.vehicle_type }} </p>
                                </p>
                              </div>

                              <p class="text-sm text-gray-500 mt-1">🆔 Code: {{ printer.user_code }}</p>
                              <p class="text-sm"
                                :class="printer.status === 'active' ? 'text-green-600' : 'text-yellow-600'">
                                Status: {{ printer.status }}
                              </p>
                            </div>
                          </div>
                        </div>

                        <!-- Quantity -->
                        <!-- Upload CSV/Excel -->
                        <div class="flex flex-col justify-center gap-4 w-full">
                          <!-- File Upload -->
                          <div class="flex flex-col w-72">
                            <label class="text-sm font-medium text-gray-700 mb-1">Upload Allocation File
                              (CSV/Excel)</label>
                            <input type="file"
                              accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                              @change="(e) => handleFileUpload(e, entry.sku?.id)"
                              class="p-2 border border-gray-300 rounded-md w-full text-sm" />
                            <p class="text-xs text-gray-500 mt-1">Accepted formats: .csv, .xls, .xlsx</p>
                          </div>

                          <!-- Action Buttons -->
                          <div class="flex gap-2 mt-6">
                            <button type="submit"
                              class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded font-semibold whitespace-nowrap">
                              Allocate
                            </button>
                            <button type="button" @click="allocateRowOpen = null"
                              class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-1.5 rounded whitespace-nowrap">
                              Cancel
                            </button>
                          </div>
                        </div>


                        <!-- Error -->
                        <div v-if="allocateError" class="text-red-600 mt-2 w-full">
                          {{ allocateError }}
                        </div>
                      </form>
                    </div>
                  </div>
                </td>
              </tr>

            </template>
            <tr v-if="inventory.length === 0">
              <td colspan="12" class="text-center py-8 text-gray-400 italic">No inventory found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>


<script>
import { useFetchData } from '@/composables/useFetchData';
import GlobalLoader from '@/components/GlobalLoader.vue';
import * as XLSX from 'xlsx';

export default {
  name: 'PlateInventory',
  components: { GlobalLoader },
  data() {
    return {
      inventory: [],
      skuList: [],
      addStockRowOpen: false,
      addStockForm: { sku_id: '', quantity: 1 },
      addStockError: '',
      addQuantityRowOpen: null,
      addQuantityError: '',
      addQuantityFile: null,
      addQuantityParsedRows: [],
      allocateRowOpen: null,
      allocateError: '',
      isLoading: true,
      uploadedFile: null,
      uploadedFileFirst: null,
      parsedRows: [],
      sku_id: '',

      // ✅ State and Zone Fields
      formData: {
        state_id: '',
        zone_id: '',
        printer_id: '',
      },
      states: [],
      zones: [],
      printers: [],
    };
  },
  computed: {
    availableSkus() {
      const usedSkuIds = this.inventory.map((item) => item.sku_id);
      return this.skuList.filter((sku) => !usedSkuIds.includes(sku.id));
    },
  },
  created() {
    this.fetchSkus();
    this.fetchInventory();
    this.fetchStates(); // ✅ fetch states on mount
  },
  methods: {
    //  Fetch State List
    async fetchStates() {
      this.isLoading = true;
      const { data, fetchData } = useFetchData(`${this.$apiBase}/get-states`);

      await fetchData({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: { country_id: 101 },
      });
      this.states = Array.isArray(data.value?.data) ? data.value.data : [];
    },
    async handleFileUpload(event, skuId, state = "uploadedFile") {
      if (!skuId) {
        this.$toast.error('SKU ID is missing. Please try again.');
        return;
      }
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();

      const fileData = await new Promise((resolve, reject) => {
        reader.onload = e => resolve(e.target.result);
        reader.onerror = e => reject(e);

        if (file.name.match(/\.csv$/i)) {
          reader.readAsText(file);
        } else {
          reader.readAsArrayBuffer(file);
        }
      });

      let workbook;
      try {
        if (file.name.match(/\.csv$/i)) {
          workbook = XLSX.read(fileData, { type: 'string' });
        } else {
          const data = new Uint8Array(fileData);
          workbook = XLSX.read(data, { type: 'array' });
        }
      } catch (err) {
        this.$toast.error('Failed to parse file. Make sure it’s a valid CSV or Excel.');
        event.target.value = '';
        return;
      }

      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: '' });

      if (!jsonData.length) {
        this.$toast.error('No data found in the file!');
        event.target.value = '';
        return;
      }
      const headerKeys = Object.keys(jsonData[0]);
      const codeKey = headerKeys.includes('oem_code')
        ? 'oem_code'
        : headerKeys[0];
      if(codeKey!='oem_code'){
        this.$toast.error('File must contain an "oem_code" column.');
        event.target.value = '';
        return;
      }
      this.parsedRows = jsonData.map((row, idx) => {
        const code = String(row[codeKey]).trim();
       
        return code
          ? { oem_code: code, sku_id: skuId }
          : null;
      }).filter(Boolean);

      if (!this.parsedRows.length) {
        this.$toast.error('All rows were empty or invalid.');
        event.target.value = '';
        return;
      }

      this[state] = file;
      console.log('Parsed rows:', this.parsedRows);
    },

    // Fetch Zone List based on selected state
    async fetchZones() {

      if (!this.formData.state_id) return;
      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/get-zones-by-state`);
      await fetchData({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: { state_id: this.formData.state_id },
      });
      this.zones = Array.isArray(data.value?.data) ? data.value.data : [];

    },

    async fetchPrinters() {
      if (!this.formData.state_id || !this.formData.zone_id) return;

      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/zone-printers`);


      await fetchData({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: {
          // state_id: this.formData.state_id,
          zone_id: this.formData.zone_id,
        },
      });

      this.printers = Array.isArray(data.value?.data) ? data.value.data : [];
    },


    //  Inventory Stuff (unchanged)
    async fetchInventory() {
      this.isLoading = true;
      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-inventory/list`);
      await fetchData({ method: 'POST' });
      this.inventory = Array.isArray(data.value?.data) ? data.value.data : [];
      this.isLoading = false;
    },
    async fetchSkus() {
      this.isLoading = true;
      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-skus`);
      await fetchData({ method: 'POST' });
      this.isLoading = false;
      this.skuList = Array.isArray(data.value?.data) ? data.value.data : [];
    },

    toggleAddStockRow() {
      this.addStockRowOpen = !this.addStockRowOpen;
      this.addStockForm = { sku_id: '', quantity: 1 };
      this.addStockError = '';
      this.addQuantityRowOpen = null;
      this.allocateRowOpen = null;
    },
    async submitAddStock() {
      this.isLoading = true;
      this.addStockError = '';
      if (!this.addStockForm.sku_id) {
        this.addStockError = 'Please select a SKU';
        return;
      }
      console.log(this.parsedRows,'parsedRows')
      if (!this.parsedRows) {
        this.addStockError = 'Please upload a file';
        return;
      }
      const { data, fetchData } = useFetchData(`${this.$apiBase}/factory/inventory/plate-inventory`);
      await fetchData({
        body: { ...this.addStockForm, plates: this.parsedRows },
      });
      if (data.value?.status) {
        this.$toast.success(data.value.message || 'Inventory added!');
        this.addStockRowOpen = false;
        await this.fetchInventory();
      } else {
        this.addStockError = data.value?.message || 'Failed to add inventory';
      }
    },

    toggleAddQuantityRow(id) {
      this.addQuantityRowOpen = this.addQuantityRowOpen === id ? null : id;
      this.addQuantityValue = 1;
      this.addQuantityError = '';
      this.addStockRowOpen = false;
      this.allocateRowOpen = null;
    },
    async handleAddQuantityFileUpload(event, skuId) {
      this.addQuantityError = '';
      this.addQuantityParsedRows = [];

      const file = event.target.files[0];
      if (!file) return;

      try {
        const fileData = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = e => resolve(e.target.result);
          reader.onerror = e => reject(e);

          if (file.name.match(/\.csv$/i)) {
            reader.readAsText(file);
          } else {
            reader.readAsArrayBuffer(file);
          }
        });

        let workbook;
        if (file.name.match(/\.csv$/i)) {
          workbook = XLSX.read(fileData, { type: 'string' });
        } else {
          const data = new Uint8Array(fileData);
          workbook = XLSX.read(data, { type: 'array' });
        }

        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: '' });

        if (!jsonData.length) {
          throw new Error('No data found in the file!');
        }

        const headerKeys = Object.keys(jsonData[0]);
        const codeKey = headerKeys.includes('oem_code') ? 'oem_code' : headerKeys[0];
        if(codeKey!='oem_code'){
          this.$toast.error('File must contain an "oem_code" column.');
          event.target.value = '';
          return;
        }
        this.addQuantityParsedRows = jsonData
          .map((row, idx) => {
            const code = String(row[codeKey]).trim();
            if (!code) {
              this.$toast.warning(`Row ${idx + 2} has no plate code - skipped.`);
              return null;
            }
            return { oem_code: code, sku_id: skuId };
          })
          .filter(Boolean);

        if (!this.addQuantityParsedRows.length) {
          throw new Error('No valid plate codes found in the file.');
        }

        this.addQuantityFile = file;
        this.$toast.success(`Successfully parsed ${this.addQuantityParsedRows.length} plate(s)`);
      } catch (err) {
        console.error('File processing error:', err);
        this.addQuantityError = err.message || 'Failed to process file. Please check the format and try again.';
        this.$refs.addQuantityFileInput.value = '';
      }
    },

    async submitAddQuantity(entry) {
      if (!this.addQuantityParsedRows.length) {
        this.addQuantityError = 'Please upload a valid file with plate data';
        return;
      }

      this.isLoading = true;
      this.addQuantityError = '';

      try {
        const { data, fetchData } = useFetchData(
          `${this.$apiBase}/factory/inventory/plate-inventory/${entry.id}`
        );

        await fetchData({
          body: {
            sku_id: entry.sku_id,
            plates: this.addQuantityParsedRows
          },
        });

        if (data.value?.status) {
          this.$toast.success(`Successfully added ${this.addQuantityParsedRows.length} plate(s) to inventory`);
          this.addQuantityRowOpen = null;
          this.addQuantityParsedRows = [];
          this.addQuantityFile = null;
          if (this.$refs.addQuantityFileInput) {
            this.$refs.addQuantityFileInput.value = '';
          }
          await this.fetchInventory();
        } else {
          throw new Error(data.value?.message || 'Failed to add plates to inventory');
        }
      } catch (error) {
        console.error('Error adding plates:', error);
        this.addQuantityError = error.message || 'An error occurred while adding plates to inventory';
      } finally {
        this.isLoading = false;
      }
    },

    toggleAllocateRow(id) {
      this.allocateRowOpen = this.allocateRowOpen === id ? null : id;
      this.allocateError = '';
      this.addStockRowOpen = false;
      this.addQuantityRowOpen = null;
    },
    async submitAllocate(entry) {
      this.isLoading = true;
      this.allocateError = '';

      if (!this.parsedRows || !this.parsedRows.length) {
        this.allocateError = 'Please upload and parse a valid file';
        this.isLoading = false;
        return;
      }

      const payload = {
        printer_id: this.formData.printer_id,
        sku_id: entry?.sku?.id,
        plates: this.parsedRows,
      };

      const { data, fetchData ,message} = useFetchData(`${this.$apiBase}/factory/inventory/plate-allocation`);
      await fetchData({
        body: payload,

      });

      if (data.value?.status) {
        this.$toast.success(data.value.message || 'Allocation successful!');
        this.allocateRowOpen = null;
        await this.fetchInventory();
      } else {
        this.allocateError = message.value || 'Failed to allocate';
      }

      this.isLoading = false;
    }
  },
};
</script>

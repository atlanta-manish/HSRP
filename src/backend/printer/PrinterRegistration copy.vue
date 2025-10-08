<template>
  <OperatorLayout>
    <section class="min-h-screen py-16">
      <div class="max-w-4xl mx-auto p-10">
        <h2 class="text-4xl font-extrabold text-center text-gray-800 mb-10">HSRP Printer Registration</h2>

        <form @submit.prevent="handleSubmit" class="space-y-10" novalidate>
          <!-- Company Details -->
          <div>
            <h3 class="text-2xl font-semibold text-gray-700 mb-6">Company Details</h3>
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <label for="company" class="block text-lg font-medium text-gray-600 mb-2">Name of Company *</label>
                <input id="company" v-model="form.company" required class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="Company Name" />
                <p v-if="errors.company" class="text-red-600 text-sm mt-1">{{ errors.company[0] }}</p>
              </div>
              <div>
                <label for="estd" class="block text-lg font-medium text-gray-600 mb-2">Year of Establishment *</label>
                <input id="estd" v-model="form.estd" type="number" min="1900" max="2099" required
                  class="w-full p-3 border border-gray-300 rounded-md" placeholder="YYYY" />
                <p v-if="errors.estd" class="text-red-600 text-sm mt-1">{{ errors.estd[0] }}</p>
              </div>
              <div class="md:col-span-2">
                <label for="address" class="block text-lg font-medium text-gray-600 mb-2">Company Address *</label>
                <input id="address" v-model="form.address" required class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="Full Address" />
                <p v-if="errors.address" class="text-red-600 text-sm mt-1">{{ errors.address[0] }}</p>
              </div>
              <div>
                <label for="landmark" class="block text-lg font-medium text-gray-600 mb-2">Landmark</label>
                <input id="landmark" v-model="form.landmark" class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="Landmark (optional)" />
              </div>
              <div>
                <label for="gstin" class="block text-lg font-medium text-gray-600 mb-2">GSTIN Number *</label>
                <input id="gstin" v-model="form.gstin" required class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="GSTIN Number" />
                <p v-if="errors.gstin" class="text-red-600 text-sm mt-1">{{ errors.gstin[0] }}</p>
              </div>
              <div>
                <label for="employee_no" class="block text-lg font-medium text-gray-600 mb-2">Number of
                  Employees</label>
                <input id="employee_no" v-model="form.employee_no" type="number" min="1"
                  class="w-full p-3 border border-gray-300 rounded-md" placeholder="e.g., 50" />
              </div>
              <div>
                <label for="fitment_capicity" class="block text-lg font-medium text-gray-600 mb-2">Fitment
                  Capacity</label>
                <input id="fitment_capicity" v-model="form.fitment_capicity" type="number" min="1"
                  class="w-full p-3 border border-gray-300 rounded-md" placeholder="Fitment Capicity of the center" />
                <p v-if="errors.fitment_capicity" class="text-red-600 text-sm mt-1">{{ errors.fitment_capicity[0] }}</p>
              </div>
              <div>
                <label for="business_type" class="block text-lg font-medium text-gray-600 mb-2">Type of Business</label>
                <input id="business_type" v-model="form.business_type"
                  class="w-full p-3 border border-gray-300 rounded-md" placeholder="e.g., Retail, Manufacturing" />
              </div>
            </div>
          </div>

          <!-- Owner Details -->
          <div>
            <h3 class="text-2xl font-semibold text-gray-700 mb-6">Owner Details</h3>
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <label for="owner" class="block text-lg font-medium text-gray-600 mb-2">Owner Name *</label>
                <input id="owner" v-model="form.owner" required class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="Owner Name" />
                <p v-if="errors.owner" class="text-red-600 text-sm mt-1">{{ errors.owner[0] }}</p>
              </div>

              <div>
                <label for="official_phone" class="block text-lg font-medium text-gray-600 mb-2">Official Phone
                  *</label>
                <input id="official_phone" v-model="form.official_phone" required
                  class="w-full p-3 border border-gray-300 rounded-md" placeholder="Official Phone" />
                <p v-if="errors.official_phone" class="text-red-600 text-sm mt-1">{{ errors.official_phone[0] }}</p>
              </div>
              <div>
                <label for="alt_phone" class="block text-lg font-medium text-gray-600 mb-2">Alternate Number</label>
                <input id="alt_phone" v-model="form.alt_phone" class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="Alternate Number" />
              </div>


            </div>
          </div>

          <!-- Document Uploads -->
          <div>
            <h3 class="text-2xl font-semibold text-gray-700 mb-6">Document Uploads</h3>
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <label for="gst_doc" class="block text-lg font-medium text-gray-600 mb-2">GST Certificate *</label>
                <input id="gst_doc" type="file" @change="onFileChange('gst_doc', $event)" required
                  class="w-full py-3 px-2 border border-gray-300 rounded-md" />
                <p v-if="errors.gst_doc" class="text-red-600 text-sm mt-1">{{ errors.gst_doc[0] }}</p>
              </div>
              <div>
                <label for="aadhaar" class="block text-lg font-medium text-gray-600 mb-2">Aadhaar Card *</label>
                <input id="aadhaar" type="file" @change="onFileChange('aadhaar', $event)" required
                  class="w-full py-3 px-2 border border-gray-300 rounded-md" />
                <p v-if="errors.aadhaar" class="text-red-600 text-sm mt-1">{{ errors.aadhaar[0] }}</p>
              </div>
              <div>
                <label for="office_pan" class="block text-lg font-medium text-gray-600 mb-2">Business PAN Card *</label>
                <input id="office_pan" type="file" @change="onFileChange('office_pan', $event)" required
                  class="w-full py-3 px-2 border border-gray-300 rounded-md" />
                <p v-if="errors.office_pan" class="text-red-600 text-sm mt-1">{{ errors.office_pan[0] }}</p>
              </div>
              <div>
                <label for="address_proof" class="block text-lg font-medium text-gray-600 mb-2">Address Proof *</label>
                <input id="address_proof" type="file" @change="onFileChange('address_proof', $event)" required
                  class="w-full py-3 px-2 border border-gray-300 rounded-md" />
                <p v-if="errors.address_proof" class="text-red-600 text-sm mt-1">{{ errors.address_proof[0] }}</p>
              </div>
              <div class="md:col-span-2">
                <label for="other_doc" class="block text-lg font-medium text-gray-600 mb-2">Other Document</label>
                <input id="other_doc" type="file" @change="onFileChange('other_doc', $event)"
                  class="w-full py-3 px-2 border border-gray-300 rounded-md" />
                <p v-if="errors.other_doc" class="text-red-600 text-sm mt-1">{{ errors.other_doc[0] }}</p>
              </div>
            </div>
          </div>

          <!-- Additional Info -->
          <div>
            <h3 class="text-2xl font-semibold text-gray-700 mb-6">Other Details</h3>
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <label for="alt_email" class="block text-lg font-medium text-gray-600 mb-2">Alternative Email</label>
                <input id="alt_email" v-model="form.alt_email" type="email"
                  class="w-full p-3 border border-gray-300 rounded-md" placeholder="Alternative Email (optional)" />
              </div>
              <div>
                <label for="website" class="block text-lg font-medium text-gray-600 mb-2">Website</label>
                <input id="website" v-model="form.website" class="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="https://example.com" />
              </div>
            </div>
            <div class="mt-6">
              <label for="remarks" class="block text-lg font-medium text-gray-600 mb-2">Remarks</label>
              <textarea id="remarks" v-model="form.remarks" rows="3"
                class="w-full p-3 border border-gray-300 rounded-md" placeholder="Any remarks or notes"></textarea>
            </div>
          </div>

          <!-- General Error -->
          <div v-if="errors.general" class="text-center text-red-600 text-lg font-semibold">
            {{ errors.general[0] }}
          </div>

          <!-- Submit -->
          <div class="text-center mt-10">
            <button type="submit"
              class="px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full shadow-lg font-bold text-xl hover:scale-105 hover:shadow-2xl transition-all"
              :disabled="isSubmitting">
              <span v-if="isSubmitting">Registering...</span>
              <span v-else>Register Dealer</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  </OperatorLayout>
</template>

<script>
import { useFetchData } from '@/composables/useFetchData';
import OperatorLayout from '@/layout/OperatorLayout.vue';

export default {
  name: "DealerRegistration",
  components: {
    OperatorLayout,
  },
  data() {
    return {
      form: {
        company: '', estd: '', address: '', landmark: '', gstin: '',
        employee_no: '', business_type: '', owner: '', fitment_capicity: '',
        official_phone: '', alt_phone: '', alt_email: '', website: '', remarks: '',
        gst_doc: null, aadhaar: null, office_pan: null, address_proof: null, other_doc: null
      },
      errors: {},
      isSubmitting: false,
      registrationSuccess: false
    };
  },
  methods: {
    onFileChange(field, event) {
      const file = event.target.files[0];
      if (file) this.form[field] = file;
    },
    resetForm() {
      this.form = {
        company: '', estd: '', address: '', landmark: '', gstin: '',
        employee_no: '', business_type: '', owner: '', fitment_capicity: '',
        official_phone: '', alt_phone: '', alt_email: '', website: '', remarks: '',
        gst_doc: null, aadhaar: null, office_pan: null, address_proof: null, other_doc: null
      };
      this.errors = {};
    },
    async handleSubmit() {
      this.isSubmitting = true;
      this.errors = {};

      // Convert form to FormData for file upload
      const formData = new FormData();
      for (const key in this.form) {
        if (this.form[key] !== null && this.form[key] !== undefined && this.form[key] !== '') {
          formData.append(key, this.form[key]);
        }
      }

      const { data, isLoading, fetchData } = useFetchData(`${this.$apiBase}/operator/registration`);
      await fetchData({
        method: 'POST',
        body: formData,
        headers: {} // Don't set Content-Type, browser will handle for FormData!
      });

      this.isSubmitting = isLoading.value;
      if (data.value && data.value.status === true) {
        this.registrationSuccess = true;
        this.resetForm();
        this.$toast.success(`Data submitted Successfully`);
        this.$router.push({ name: 'Login' });
      }
      else if (data.value && data.value.error && typeof data.value.error === 'object') {
        this.errors = data.value.error;
      }
      else if (data.value && data.value.error) {
        this.errors = { general: [data.value.error] };
      }
    }
  }
};
</script>

<style scoped>
/* Optional custom styles for the form components */
</style>

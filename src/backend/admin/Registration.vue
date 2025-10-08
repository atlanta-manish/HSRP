<template>
  <AdminLayout>
    <div class="max-w-3xl mx-auto bg-white p-0 space-y-8 rounded-lg">
      <div class="flex flex-col items-center rounded-t-2xl">
        <h1 class="text-3xl m-2 font-bold text-gray-700 mt-8 tracking-wide">
          HSRP Member Registration
        </h1>
      </div>

      <!-- General Error Display -->
      <!-- <div v-if="errors.general"
        class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded relative mb-4 mt-6">
        <ul>
          <li v-for="(err, idx) in errors.general" :key="idx">{{ err }}</li>
        </ul>
      </div> -->

      <!-- Registration Form -->
      <form
        @submit.prevent="handleSubmit"
        class="space-y-6 px-2 sm:px-8 pb-8 pt-4"
        autocomplete="off"
      >
        <!-- Name Field -->
        <div>
          <label for="name" class="block text-sm font-semibold text-blue-900"
            >User Name</label
          >
          <input
            type="text"
            id="name"
            v-model="form.name"
            placeholder="Enter your user name"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            :class="{ 'border-red-500': errors.name }"
            :aria-invalid="!!errors.name"
            :aria-describedby="errors.name ? 'name-error' : null"
          />
          <div
            v-if="errors.name && errors.name[0]"
            id="name-error"
            class="text-red-500 text-sm mt-1"
          >
            {{ errors.name[0] }}
          </div>
        </div>

        <!-- Email Field -->
        <div>
          <label for="email" class="block text-sm font-semibold text-blue-900"
            >Email</label
          >
          <input
            type="email"
            id="email"
            v-model="form.email"
            placeholder="Enter your email"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            :class="{ 'border-red-500': errors.email }"
            :aria-invalid="!!errors.email"
            :aria-describedby="errors.email ? 'email-error' : null"
          />
          <div
            v-if="errors.email && errors.email[0]"
            id="email-error"
            class="text-red-500 text-sm mt-1"
          >
            {{ errors.email[0] }}
          </div>
        </div>

        <!-- Phone Field -->
        <div>
          <label for="phone" class="block text-sm font-semibold text-blue-900"
            >Phone</label
          >
          <input
            type="tel"
            id="phone"
            v-model="form.phone"
            placeholder="Enter your phone number"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            :class="{ 'border-red-500': errors.phone }"
            :aria-invalid="!!errors.phone"
            :aria-describedby="errors.phone ? 'phone-error' : null"
          />
          <div
            v-if="errors.phone && errors.phone[0]"
            id="phone-error"
            class="text-red-500 text-sm mt-1"
          >
            {{ errors.phone[0] }}
          </div>
        </div>

        <!-- Password Field -->
        <div>
          <label
            for="password"
            class="block text-sm font-semibold text-blue-900"
            >Password</label
          >
          <input
            type="password"
            id="password"
            v-model="form.password"
            placeholder="Enter your password"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            :class="{ 'border-red-500': errors.password }"
            :aria-invalid="!!errors.password"
            :aria-describedby="errors.password ? 'password-error' : null"
          />
          <div
            v-if="errors.password && errors.password[0]"
            id="password-error"
            class="text-red-500 text-sm mt-1"
          >
            {{ errors.password[0] }}
          </div>
        </div>

        <!-- Confirm Password Field -->
        <div>
          <label
            for="password_confirmation"
            class="block text-sm font-semibold text-blue-900"
            >Confirm Password</label
          >
          <input
            type="password"
            id="password_confirmation"
            v-model="form.password_confirmation"
            placeholder="Confirm your password"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            :class="{ 'border-red-500': errors.password_confirmation }"
            :aria-invalid="!!errors.password_confirmation"
            :aria-describedby="
              errors.password_confirmation
                ? 'password-confirmation-error'
                : null
            "
          />
          <div
            v-if="
              errors.password_confirmation && errors.password_confirmation[0]
            "
            id="password-confirmation-error"
            class="text-red-500 text-sm mt-1"
          >
            {{ errors.password_confirmation[0] }}
          </div>
        </div>

        <!-- Role Field -->
        <div>
          <label for="role" class="block text-sm font-semibold text-blue-900"
            >Role</label
          >
          <select
            id="role"
            v-model="form.role"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            :class="{ 'border-red-500': errors.role }"
            :aria-invalid="!!errors.role"
            :aria-describedby="errors.role ? 'role-error' : null"
          >
            <option value="">Select Role</option>
            <option value="dealer">Dealer</option>
            <option value="operator">Operator</option>
            <option value="admin">Admin</option>
            <option value="printer">Printer</option>
            <option value="factory">Factory</option>
            <option value="account">Account Keeper</option>
            <option value="oem">OEM</option>
          </select>
          <div
            v-if="errors.role && errors.role[0]"
            id="role-error"
            class="text-red-500 text-sm mt-1"
          >
            {{ errors.role[0] }}
          </div>
        </div>

        <!-- Submit Button -->
        <div class="pt-2 flex justify-center">
          <BaseButton type="submit" :disabled="isSubmitting">
            <span v-if="isSubmitting">
              <svg
                class="animate-spin h-5 w-5 mr-2 text-white inline"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
              Registering...
            </span>
            <span v-else>Register Member</span>
          </BaseButton>
        </div>
      </form>

      <!-- Success Message -->
      <!-- <div v-if="registrationSuccess"
        class="mt-6 text-green-600 text-lg font-semibold flex items-center justify-center">
        <svg class="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        Registration successful!
        <button @click="resetForm" class="ml-3 text-blue-600 underline font-normal">Register another dealer</button>
      </div> -->
    </div>
  </AdminLayout>
</template>

<script>
import ErrorAlert from "@/components/utility/ErrorAlert.vue";
import AdminLayout from "@/layout/AdminLayout.vue";
import { useFetchData } from "@/composables/useFetchData";
import BaseButton from "@/components/BaseButton.vue";
export default {
  name: "RegisterUser",
  components: { AdminLayout, BaseButton },
  data() {
    return {
      form: {
        name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: "",
        role: "",
      },
      errors: {},
      authorized: false,
      isSubmitting: false,
      registrationSuccess: false,
    };
  },

  methods: {
    async handleSubmit() {
      this.isSubmitting = true;
      this.clearErrors();

      const { data, isLoading, fetchData } = useFetchData(
        `${this.$apiBase}/admin/registration`
      );

      await fetchData({
        method: "POST",
        body: this.form,
      });

      this.isSubmitting = isLoading.value;
      if (data.value && data.value.status === true) {
        this.registrationSuccess = true;
        this.resetForm();
        this.$toast.success(`Registraion Successful`);
        this.$router.push({ name: "Members" });
      } else if (
        data.value &&
        data.value.error &&
        typeof data.value.error === "object"
      ) {
        this.errors = data.value.error;
      } else if (data.value && data.value.error) {
        this.errors = { general: [data.value.error] };
      }
    },

    resetForm() {
      this.form = {
        name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: "",
        role: "",
      };
      this.clearErrors();
    },
    clearErrors() {
      this.errors = {};
    },
  },
};
</script>

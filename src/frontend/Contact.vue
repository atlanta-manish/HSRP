<template>
  <DefaultLayout>
    <div class="min-h-screen py-10 px-4">
      <!-- Main Contact Card -->
      <div class="flex justify-center items-center min-h-[120px] mt-20">
        <span class="font-bold text-3xl text-gray-800 text-center">
          Need assistance? We're here to help!
        </span>
      </div>
      <div
        class="bg-white mt-2 max-w-5xl mx-auto grid md:grid-cols-2 overflow-hidden rounded-2xl"
      >
        <!-- Left Panel: Address -->
        <div
          class="bg-white text-white p-10 space-y-6 flex flex-col justify-center"
        >
          <div>
            <h2 class="text-2xl text-gray-700 font-bold mb-2">
              HSRP India Support Center
            </h2>
            <p class="text-gray-700">
              2nd Floor, Connaught Place, New Delhi – 110001
            </p>
            <hr class="my-4 text-gray-700" />
            <p class="text-gray-700">
              For any queries or assistance, please reach out to us through the
              following channels:
            </p>
          </div>

          <div>
            <h3 class="text-xl text-gray-700 font-semibold">Phone Support</h3>
            <p class="text-gray-700">+91-9876543210</p>
            <p class="text-gray-700 text-sm">
              Available: Monday – Saturday, 10:00 AM – 6:00 PM
            </p>
          </div>

          <div>
            <h3 class="text-xl text-gray-700 font-semibold">Email Support</h3>
            <ul class="text-gray-700 text-sm space-y-1">
              <li><strong>Delhi & NCR:</strong> delhi@hsrpindia.com</li>
              <li><strong>Maharashtra:</strong> maha@hsrpindia.com</li>
              <li><strong>Karnataka:</strong> karnataka@hsrpindia.com</li>
              <li><strong>Uttar Pradesh:</strong> up@hsrpindia.com</li>
              <li><strong>Tamil Nadu:</strong> tn@hsrpindia.com</li>
              <li><strong>West Bengal:</strong> wb@hsrpindia.com</li>
            </ul>
            <p class="text-gray-700 text-xs mt-2">
              We respond to most emails within one to three business day.
            </p>
          </div>
        </div>

        <!-- Right Panel: Contact Form -->
        <div class="p-10">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">
            Contact Our Support Team
          </h2>
          <form @submit.prevent="submitForm" class="space-y-5">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Your Name</label
              >
              <BaseInput
                v-model="form.name"
                required
                type="text"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Email Address</label
              >
              <BaseInput
                v-model="form.email"
                required
                type="email"
                placeholder="Enter your email address"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Your Message</label
              >
              <BaseTextarea
                v-model="form.message"
                required
                rows="4"
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Send Your Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script>
import BaseInput from "@/components/BaseInput.vue";
import BaseTextarea from "@/components/BaseTextarea.vue";
import DefaultLayout from "@/layout/DefaultLayout.vue";

export default {
  components: {
    DefaultLayout,
    BaseInput,
    BaseTextarea,
  },
  name: "ContactPage",
  data() {
    return {
      form: {
        name: "",
        email: "",
        message: "",
      },
    };
  },
  methods: {
    submitForm() {
      alert("Thanks for contacting us! Our support team will reach out soon.");
      this.form.name = "";
      this.form.email = "";
      this.form.message = "";
    },
  },
};
</script>

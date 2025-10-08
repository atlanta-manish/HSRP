<template>
  <DefaultLayout>
  <div class="mt-10 p-6 max-w-5xl mx-auto bg-gray-50 rounded-2xl shadow mb-10">
    <h1 class="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
    <div
      v-for="(faq, index) in faqs"
      :key="index"
      class="mb-4 border-b pb-4"
    >
      <h2
        class="text-xl font-semibold cursor-pointer flex justify-between items-center transition-colors duration-300"
        @click="toggleFaq(index)"
      >
        <span>{{ index + 1 }}. {{ faq.question }}</span>
        <span class="text-blue-600 text-2xl transition-transform duration-300">
          {{ faq.open ? '−' : '+' }}
        </span>
      </h2>

      <!-- Animated Answer -->
      <transition name="accordion" mode="out-in">
        <p v-if="faq.open" class="mt-2 text-gray-700 text-base leading-relaxed">
          {{ faq.answer }}
        </p>
      </transition>
    </div>
  </div>
</DefaultLayout>
</template>

<script>
import DefaultLayout from '@/layout/DefaultLayout.vue';

export default {
  components: {
    DefaultLayout,
  },
  name: "FaqPage",
  data() {
    return {
      faqs: [
        {
          question: "What is an HSRP (High Security Registration Plate)?",
          answer:
            "It is a standardized number plate issued by the government to ensure vehicle identity security.",
          open: false,
        },
        {
          question: "Is HSRP mandatory in India?",
          answer:
            "Yes, as per Central Motor Vehicle Rules, HSRP is mandatory for all vehicles registered before April 2019.",
          open: false,
        },
        {
          question: "What is the penalty for not having an HSRP?",
          answer:
            "Penalties may include fines up to ₹5,000 or even vehicle seizure in some states.",
          open: false,
        },
        {
          question: "Can I install HSRP myself?",
          answer:
            "No. Only authorized vendors can install HSRP plates to ensure tamper-proofing.",
          open: false,
        },
        {
          question: "How long does it take to get my HSRP?",
          answer:
            "Typically, it takes 3–7 working days after booking, depending on the vendor and city.",
          open: false,
        },
        {
          question: "Is color-coded fuel sticker compulsory?",
          answer:
            "Yes. All vehicles must carry a color-coded sticker indicating fuel type (Petrol, Diesel, etc.) as per government norms.",
          open: false,
        },
        {
          question: "Do electric vehicles require HSRP?",
          answer:
            "Yes, electric vehicles must also have HSRP and green color-coded stickers.",
          open: false,
        },
        {
          question: "How do I check if my HSRP is valid?",
          answer:
            "You can verify the status on the official vendor portal where you booked it.",
          open: false,
        },
        {
          question: "Can I transfer my HSRP to another vehicle?",
          answer:
            "No. HSRP is vehicle-specific and non-transferable.",
          open: false,
        },
        {
          question: "Is there a deadline for getting HSRP?",
          answer:
            "Many states set phased deadlines. Check with your local RTO or transport department.",
          open: false,
        },
      ],
    };
  },
  methods: {
    toggleFaq(index) {
      // Close all first
      this.faqs.forEach((faq, i) => {
        if (i !== index) faq.open = false;
      });

      // Toggle current one
      this.faqs[index].open = !this.faqs[index].open;
    },
  },
};
</script>

<style scoped>
h2:hover {
  color: #2563eb;
}

.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.4s ease;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
  transform: scaleY(0.95);
}
.accordion-enter-to,
.accordion-leave-from {
  max-height: 200px;
  opacity: 1;
  transform: scaleY(1);
}
</style>

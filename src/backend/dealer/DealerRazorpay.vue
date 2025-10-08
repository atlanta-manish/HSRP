<template>

    <div class="fixed   inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
        <div class="bg-white  rounded-lg shadow-lg p-6  relative flex flex-col items-center">
            <p class="py-4 text-dark-600">Choose Recharge Plan</p>
            <!-- Close button -->
            <button @click="handleClose" aria-label="Close modal"
                class="absolute top-2 ml-5 right-3 text-2xl font-bold text-gray-700 hover:text-red-600 transition-colors">
                ×
            </button>

            <!-- Buttons -->
            <div class="flex space-x-4">
                <button v-for="amount in amounts" :key="amount"
                    class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition"
                    @click="handleClick(amount)">
                    {{ amount }}
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import axios from "axios";
import Toastify from 'toastify-js';
import "toastify-js/src/toastify.css";
export default {
    name: "AmountModal",
    data() {
        return {
            amounts: this.recharge_amount,
            token: localStorage.getItem('token'),
        };
    },
    props: {
        recharge_amount: {
            type: Array,
            required: true
        }
    },
    mounted() {
        
        this.loadRazorpayScriptAndFetchDetails();
    },
    methods: {
        async loadRazorpayScriptAndFetchDetails() {


            if (typeof window.Razorpay === 'undefined') {
                const script = document.createElement('script');
                script.src = 'https://checkout.razorpay.com/v1/checkout.js';
                script.async = true;
                document.body.appendChild(script);

                await new Promise((resolve) => {
                    script.onload = resolve;
                    script.onerror = () => {
                        console.error('Failed to load Razorpay SDK');
                        resolve();
                    };
                });
            }
        },
        handleClose() {
            this.$emit("close");
        },
        async handleClick(amount) {
            const self = this;
            this.$emit("showloader");
            await this.loadRazorpayScriptAndFetchDetails();

            try {
                const response = await axios.post(
                    `${this.$apiBase}/dealer/create-order`,
                    { amount },
                    {
                        headers: {
                            Authorization: `Bearer ${this.token}`
                        }
                    }
                );

                const result = response.data;
                if (!result.order_id) throw new Error(result.message || 'Order creation failed');

                const options = {
                    key: result.key,
                    amount: amount * 100,
                    currency: 'INR',
                    name: 'HSRP App',
                    description: 'Payment by Dealer',
                    order_id: result.order_id,
                    callback_url: window.location.href,
                    handler: async function verifyOrder(response) {
                        try {
                            const verifyRes = await fetch(`${self.$apiBase}/dealer/verify-order`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                    Authorization: `Bearer ${localStorage.getItem('token')}`
                                },
                                body: JSON.stringify({
                                    razorpay_payment_id: response.razorpay_payment_id,
                                    razorpay_order_id: response.razorpay_order_id,
                                    razorpay_signature: response.razorpay_signature,
                                    amount: amount,


                                })
                            })

                            const verifyResult = await verifyRes.json()
                            if (!verifyRes.ok || verifyResult.status !== 'success') {
                                throw new Error(verifyResult.message || 'Verification failed')
                            }
                             location.reload()
                            console.log(verifyResult)
                        } catch (verifyErr) {
                            console.log('error occured')
                        }
                    },

                    theme: {
                        color: '#22c55e'
                    }
                }

                const rzp = new window.Razorpay(options);

                this.$emit("close");
                rzp.open()
                


             

            } catch (error) {
                this.$toast.error("Error creating order");
                this.$emit("close");
                console.error("Error creating order:", error);
            }
        },
    },
};
</script>

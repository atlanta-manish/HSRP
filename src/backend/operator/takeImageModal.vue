<template>
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 class="text-lg font-semibold mb-4">Upload Image for Order #{{ order_id }}</h2>

            <form @submit.prevent="handleSubmit">
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-1">Front Image or Sticker (Required)</label>
                    <input type="file" accept="image/*" @change="handlePrimaryImageChange" required class="w-full" />

                    <label class="block text-sm font-medium mt-4 mb-1">Back Image (Optional)</label>
                    <input type="file" accept="image/*" @change="handleSecondaryImageChange" class="w-full" />

                    <label class="block text-sm font-medium my-2">Enter Order Id</label>
                    <input type="text" required class="w-full border border-2" v-model="enteredOrderId" />
                </div>

                <div class="flex justify-end gap-2">
                    <button type="button" @click="handleClose" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
                        Cancel
                    </button>
                    <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                        Upload
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        order_id: {
            type: [Number, String],
            required: true,
        },
        type: {
            type: String,
            default: 'operator',
            validator: (value) => ['dealer', 'operator'].includes(value)
        },
    },
    data() {
        return {
            primaryImage: null,
            secondaryImage: null,
            enteredOrderId: '',
        };
    },
    methods: {
        handlePrimaryImageChange(event) {
            this.primaryImage = event.target.files[0];
        },
        handleSecondaryImageChange(event) {
            this.secondaryImage = event.target.files[0];
        },
        handleClose() {
            this.$emit('close');
        },
        async handleSubmit() {
            if (this.enteredOrderId !== String(this.order_id)) {
                this.$toast.error("Order ID does not match!");
                return;
            }

            if (!this.primaryImage || !this.primaryImage.type.startsWith('image/')) {
                this.$toast.error("Please upload a valid primary image.");
                return;
            }

            const formData = new FormData();
            formData.append('order_id', this.enteredOrderId);
            formData.append('image', this.primaryImage);

            if (this.secondaryImage && this.secondaryImage.type.startsWith('image/')) {
                formData.append('image_2', this.secondaryImage);
            }

            try {
                const token = localStorage.getItem('token');
                const endpoint = this.type === 'dealer' ? 'dealer/complete-order' : 'operator/complete-order';
                const response = await fetch(`${this.$apiBase}/${endpoint}`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    body: formData
                });

                if (!response.ok) {
                    throw new Error('Upload failed');
                }

                this.$emit('complete');
            } catch (error) {
                this.$toast.error("Failed to upload image.");
            }

            this.$emit('close');
        }
    }
};
</script>

<template>
  <button
    @click="logout"
    class="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition text-sm"
  >
    Logout
  </button>
</template>

<script setup>
import { useAuth } from "@/composables/useAuth";
import { useRouter } from "vue-router";

const router = useRouter();
const { setToken } = useAuth();

const logout = () => {
  setToken(null);
  router.push("/login");
};
</script>

// src/composables/useAuth.js
import { ref, computed } from 'vue';

// Get token from localStorage if available
const token = ref(localStorage.getItem('token') || '');

// Computed property to check if the user is logged in
const isLoggedIn = computed(() => !!token.value);

// Function to set the token and store it in localStorage
function setToken(value) {
  token.value = value;
  if (value) {
    localStorage.setItem('token', value);
  } else {
    localStorage.removeItem('token');
  }
}

// Authentication functions
const auth = {
  getToken() {
    return token.value;
  },
  isLoggedIn() {
    return isLoggedIn.value;
  },
  logout(router) {
    setToken('');
    if (router) {
      router.push('/login'); // Redirect to login page
    }
  },
  setToken(value) {
    setToken(value);
  },
};

// Composable useAuth
export function useAuth() {
  return {
    token,
    isLoggedIn,
    setToken,
  };
}

export default {
  install(app) {
    app.config.globalProperties.$auth = auth; 
  },
};

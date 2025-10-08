import './assets/tailwind.css';
import './assets/index.css';

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { API_BASE_URL } from './config/api';
import GlobalLoader from './components/GlobalLoader.vue'
import ErrorAlert from './components/utility/ErrorAlert.vue';
import { formatTicketDate } from './components/utility/FormatTicketDate.js';
import VueToast from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-bootstrap.css';

import authPlugin from './plugins/auth';

const app = createApp(App);

app.config.globalProperties.$apiBase = API_BASE_URL;
app.config.globalProperties.$capitalize = (str) => {
    if (!str) return ''
    return str.replace(/\b\w/g, char => char.toUpperCase())
};
app.config.globalProperties.$formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return date.toLocaleDateString('en-GB', options); 
};
app.config.globalProperties.$formatTicketDate = formatTicketDate;
app.use(router);
app.use(VueToast);
app.component('ErrorAlert', ErrorAlert);
app.use(authPlugin, { router });
app.component('GlobalLoader', GlobalLoader)
app.mount('#app');




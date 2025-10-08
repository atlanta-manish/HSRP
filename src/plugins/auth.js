// src/plugins/auth.js
import { useAuth } from '@/composables/useAuth';

export default {
  install(app, options) {
    const auth = useAuth();

    app.config.globalProperties.$auth = {
      getToken() {
        return auth.token.value;
      },
      isLoggedIn() {
        return auth.isLoggedIn.value;
      },
      logout() {
        auth.setToken('');
        if (options?.router) {
          options.router.push('/login');
        }
      },
      setToken(value) {
        auth.setToken(value);
      },
    };
  },
};

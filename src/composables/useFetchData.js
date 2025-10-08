import { ref } from "vue";
import { useAuth } from "./useAuth";

export function useFetchData(apiEndpoint) {
  const { token, isLoggedIn } = useAuth();
  const data = ref(null);
  const message = ref("");
  const isLoading = ref(true);
  const authorized = ref(false);

  const fetchData = async ({
    method = "POST",
    body = null,
    headers = {},
  } = {}) => {
    if (!isLoggedIn.value || !token.value) {
      message.value = "Unauthorized";
      authorized.value = false;
      isLoading.value = false;
      return;
    }

    try {
      isLoading.value = true;

      // Prepare headers
      let fetchHeaders = {
        Authorization: `Bearer ${token.value}`,
        Accept: "application/json",
        ...headers,
      };

      let fetchBody = body;

      // Only set Content-Type for JSON, NOT for FormData
      if (body && !(body instanceof FormData)) {
        fetchHeaders["Content-Type"] = "application/json";
        fetchBody = JSON.stringify(body);
      }

      const response = await fetch(apiEndpoint, {
        method,
        headers: fetchHeaders,
        ...(fetchBody && { body: fetchBody }),
      });

      const contentType = response.headers.get("content-type");

      if (!response.ok || !contentType?.includes("application/json")) {
        const errorJson = await response.json().catch(() => null);
        throw new Error(
          errorJson?.message || "Invalid token or bad response format"
        );
      }

      const result = await response.json();
      data.value = result;
      message.value = result?.message || "";

      message.value = result?.message || "";
      // data.value = result?.data?.user || result?.data || result;
      // message.value = result?.message || result?.data?.message || '';
      authorized.value = true;
    } catch (err) {
      console.error("Error fetching data:", err);
      authorized.value = false;
      message.value = err.message || "Error fetching data";
    } finally {
      isLoading.value = false;
    }
  };

  return {
    data,
    message,
    isLoading,
    authorized,
    fetchData,
  };
}

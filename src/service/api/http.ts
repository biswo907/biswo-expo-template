import { storage, STORAGE_KEYS } from "@/src/utils/auth-storage";
import axios from "axios";

const http = axios.create({
  baseURL: "https://mmg-server.onrender.com/api/v1",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

// ✅ Attach token automatically
http.interceptors.request.use(async (config) => {
  const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
}, Promise.reject);

// ✅ Global auth failure handling
http.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await storage.remove(STORAGE_KEYS.ACCESS_TOKEN);
      await storage.remove(STORAGE_KEYS.USER_PROFILE);

      console.log("Session expired → redirect to login", error);
      // Optional: emit logout event / reset query cache
    }

    return Promise.reject(error);
  }
);

export default http;

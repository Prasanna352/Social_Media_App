import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090/api",
});

// Add JWT token automatically, but skip /posts to avoid 403
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && !config.url.includes("/posts")) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

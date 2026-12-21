import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",
  timeout: 15000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("access_token");
    const campusId = sessionStorage.getItem("campus_id");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (campusId) {
      config.headers["X-Campus-ID"] = campusId;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      error.config?.url !== "/login"
    ) {
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("campus_id");

      window.dispatchEvent(new Event("auth:unauthorized"));
    }

    return Promise.reject(error);
  }
);

export default api;

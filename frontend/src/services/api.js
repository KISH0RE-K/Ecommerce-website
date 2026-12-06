import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginAttempt = error.config?.url?.includes("/users/login");
    if (error.response?.status === 401 && !isLoginAttempt && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("auth-expired"));
    }
    return Promise.reject(error);
  }
);

export const getCategories = () => api.get("/categories");
export const getProducts = (categoryId) =>
  api.get("/products", { params: categoryId ? { categoryId } : {} });

export const registerUser = (data) => api.post("/users/register", data);
export const loginUser = (data) => api.post("/users/login", data);

export const placeOrder = (items) => api.post("/orders", { items });
export const getMyOrders = () => api.get("/orders/my");

export function errorMessage(err) {
  if (err.response) {
    if (err.response.data && err.response.data.error) {
      return err.response.data.error;
    }
    if (err.response.status === 401) {
      return "Please log in again.";
    }
    return `Request failed (status ${err.response.status}).`;
  }
  return "Cannot reach the server. Is the backend running?";
}
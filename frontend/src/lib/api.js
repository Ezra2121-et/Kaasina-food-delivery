import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthApi = {
  async login(phone, password) {
    const { data } = await api.post("/auth/login", { phone, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    return data;
  },
  async register(name, phone, password) {
    const { data } = await api.post("/auth/register", { name, phone, password });
    return data;
  },
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  },
  isAdmin() {
    return localStorage.getItem("role") === "admin";
  }
};

export const OrdersApi = {
  create(order) {
    return api.post("/orders", order).then((res) => res.data);
  },
  adminList() {
    return api.get("/admin/orders").then((res) => res.data);
  },
  updateStatus(id, status) {
    return api.patch(`/admin/orders/${id}/status`, { status }).then((res) => res.data);
  },
  getById(id) {
    return api.get(`/orders/${id}`).then((res) => res.data);
  },
};

export const FoodsApi = {
  list() {
    return api.get("/foods").then(r => r.data);
  },
  create(food) {
    return api.post("/foods", food).then(r => r.data);
  },
  update(id, food) {
    return api.put(`/foods/${id}`, food).then(r => r.data);
  },
  remove(id) {
    return api.delete(`/foods/${id}`).then(r => r.data);
  },
};

export const CustomersApi = {
  list() {
    return api.get("/customers").then(r => r.data);
  }
}



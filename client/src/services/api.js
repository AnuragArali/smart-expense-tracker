import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

export function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

// Attach JWT Token
API.interceptors.request.use((config) => {
  const user = getStoredUser();

  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
});

// Handle expired/invalid tokens
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || "";
    const isAuthRoute =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register");

    if (error.response?.status === 401 && !isAuthRoute) {
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// Expense APIs
export const getExpenses = () => API.get("/expenses");
export const addExpense = (data) => API.post("/expenses", data);
export const updateExpense = (id, data) => API.put(`/expenses/${id}`, data);
export const deleteExpense = (id) => API.delete(`/expenses/${id}`);

// Budget APIs
export const getCurrentBudget = () => API.get("/budget");
export const saveBudget = (limit) => API.post("/budget", { limit });

// Income APIs
export const getIncome = () => API.get("/income");
export const addIncome = (data) => API.post("/income", data);
export const updateIncome = (id, data) => API.put(`/income/${id}`, data);
export const deleteIncome = (id) => API.delete(`/income/${id}`);

// AI APIs
export const getAIInsights = () => API.get("/ai");

// Analytics APIs
export const getAnalytics = (params = {}) => API.get("/analytics", { params });

// Receipt OCR & AI Chat APIs
export const scanReceipt = (text) => API.post("/receipt", { text });
export const askAI = (question, chatId) =>
  API.post("/chat", { question, chatId });

export default API;

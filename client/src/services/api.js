import axios from "axios";

const API = axios.create({
  baseURL: "https://smart-expense-tracker-api-qsls.onrender.com/api",
});

// Attach JWT Token
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
});

// ======================
// Expense APIs
// ======================

export const getExpenses = () =>
  API.get("/expenses");

export const addExpense = (data) =>
  API.post("/expenses", data);

export const updateExpense = (id, data) =>
  API.put(`/expenses/${id}`, data);

export const deleteExpense = (id) =>
  API.delete(`/expenses/${id}`);

// ======================
// Budget APIs
// ======================

export const getCurrentBudget = () =>
  API.get("/budget/current");

export const saveBudget = (amount) =>
  API.post("/budget", { amount });

// ======================
// Income APIs
// ======================

export const getIncome = () =>
  API.get("/income");

export const addIncome = (data) =>
  API.post("/income", data);

export const updateIncome = (id, data) =>
  API.put(`/income/${id}`, data);

export const deleteIncome = (id) =>
  API.delete(`/income/${id}`);

// ======================
// AI APIs
// ======================


export const getAIInsights = () =>
  API.get("/ai");

// ======================
// Analytics APIs
// ======================

export const getAnalytics = (params = {}) =>
  API.get("/analytics", {
    params,
  });

// ======================
// Receipt OCR APIs
// ======================

export const scanReceipt = (text) =>
  API.post("/receipt", { text });
export const askAI = (
  question,
  chatId
) =>
  API.post("/chat", {
    question,
    chatId,
  });

export default API;
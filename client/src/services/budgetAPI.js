import API from "./api";

// Get Current Budget
export const getBudget = () => {
  return API.get("/budget");
};

// Create Budget
export const createBudget = (limit) => {
  return API.post("/budget", { limit });
};

// Update Budget
export const updateBudget = (id, limit) => {
  return API.put(`/budget/${id}`, {
    limit,
  });
};

// Delete Budget
export const deleteBudget = (id) => {
  return API.delete(`/budget/${id}`);
};
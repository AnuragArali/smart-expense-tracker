import API from "./api";

export const getAnalytics = (params = {}) =>
  API.get("/analytics", {
    params,
  });
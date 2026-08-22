import API from "./api";

export const sendEmailReport = () => {
  return API.post("/report/send");
};
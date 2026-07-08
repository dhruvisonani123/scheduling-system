import api from "../api/axios";

export const createAvailability = (data) => {
  return api.post("/availability", data);
};

export const getAvailability = () => {
  return api.get("/availability");
};
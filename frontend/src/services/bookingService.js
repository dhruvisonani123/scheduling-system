import api from "../api/axios";

export const getBookingPage = (bookingLink) => {
  return api.get(`/book/${bookingLink}`);
};

export const createBooking = (bookingLink, data) => {
  return api.post(`/book/${bookingLink}`, data);
};

export const getMyBookings = () => {
  return api.get("/book");
};

export const cancelBooking = (bookingId) => {
  return api.put(`/book/${bookingId}/cancel`);
};

export const getDashboardStats = async () => {
    const response = await api.get("/bookings/dashboard-stats");
    return response.data;
};
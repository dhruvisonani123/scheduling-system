import api from "../api/axios";

export const getMyBookings = () => {
  return api.get("/book");
};

export const cancelBooking = async (bookingId) => {
    const response = await api.put(`/bookings/${bookingId}/cancel`);
    return response.data;
};
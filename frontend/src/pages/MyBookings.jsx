import { useEffect, useState } from "react";
import { getMyBookings, cancelBooking } from "../services/myBookingService";

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const loadBookings = async () => {
        try {
            setLoading(true);

            const response = await getMyBookings();

            setBookings(response.data.data);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    const handleCancelBooking = async (bookingId) => {
        try {

            const response = await cancelBooking(bookingId);

            alert(response.data.message);

            await loadBookings();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }
    };
    useEffect(() => {
        loadBookings();
    }, []);

    return (
        <div className="container mt-5">
            <h2>My Bookings</h2>
            {loading ? (
                <h5>Loading bookings...</h5>
            ) : bookings.length === 0 ? (
                <h5>No bookings found</h5>
            ) : (
                <table className="table table-bordered table-striped mt-4">
                    <thead>
                        <tr>
                            <th>Guest</th>
                            <th>Email</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking._id}>
                                <td>{booking.guestName}</td>
                                <td>{booking.guestEmail}</td>
                                <td>
                                    {new Date(booking.date).toLocaleDateString()}
                                </td>
                                <td>
                                    {booking.startTime} - {booking.endTime}
                                </td>
                                <td>
                                    <span
                                        className={
                                            booking.status === "confirmed"
                                                ? "badge bg-success"
                                                : "badge bg-danger"
                                        }
                                    >
                                        {booking.status}
                                    </span>
                                </td>
                                <td>
                                    {booking.status === "confirmed" ? (
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => {
                                                if (window.confirm("Are you sure you want to cancel this booking?")) {
                                                    handleCancelBooking(booking._id);
                                                }
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    ) : (
                                        <span className="text-danger">
                                            Cancelled
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )
            }
        </div>
    );
};

export default MyBookings;
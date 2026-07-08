import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { getBookingPage, createBooking } from "../services/bookingService";
import { toast } from "react-toastify";
const BookingPage = () => {

    const { bookingLink } = useParams();
    const [bookingData, setBookingData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedStartTime, setSelectedStartTime] = useState("");
    const [selectedEndTime, setSelectedEndTime] = useState("");
    const [guestName, setGuestName] = useState("");
    const [guestEmail, setGuestEmail] = useState("");

    const loadBookingPage = async () => {
        try {
            const response = await getBookingPage(bookingLink);

            setBookingData(response.data.data);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadBookingPage();
    }, []);
    if (loading) {
        return <h3 className="text-center mt-5">Loading...</h3>;
    }
    const handleBooking = async () => {
        try {
            if (
                !guestName ||
                !guestEmail ||
                !selectedStartTime
            ) {
                alert("Please complete the form.");
                return;
            }

            const payload = {
                guestName,
                guestEmail,
                date: new Date(selectedDate)
                    .toISOString()
                    .split("T")[0],
                startTime: selectedStartTime,
                endTime: selectedEndTime,
            };

            const response = await createBooking(
                bookingLink,
                payload
            );

            toast.success(response.data.message);

            setGuestName("");
            setGuestEmail("");
            setSelectedDate("");
            setSelectedStartTime("");
            setSelectedEndTime("");
            await loadBookingPage();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Booking failed"
            );
        }
    };
    return (
        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2>{bookingData.host.name}</h2>

                    <hr />

                    <h4>Available Slots</h4>

                    {
                        bookingData.availableSlots.map((day) => (

                            <div key={day.date} className="mb-4">

                                <h5>
                                    {new Date(day.date).toLocaleDateString()}
                                </h5>

                                {
                                    day.slots.map((slot, index) => (
                                        <button
                                            className={
                                                selectedStartTime === slot.startTime &&
                                                    selectedDate === day.date
                                                    ? "btn btn-primary m-1"
                                                    : "btn btn-outline-primary m-1"
                                            }
                                            onClick={() => {
                                                setSelectedDate(day.date);
                                                setSelectedStartTime(slot.startTime);
                                                setSelectedEndTime(slot.endTime);
                                            }}
                                        >
                                            {slot.startTime} - {slot.endTime}
                                        </button>

                                    ))
                                }

                            </div>

                        ))
                    }
                    <hr />

                    <h4>Book Appointment</h4>

                    <p>
                        Selected Slot:
                        <strong>
                            {" "}
                            {selectedStartTime
                                ? `${selectedStartTime} - ${selectedEndTime}`
                                : "No slot selected"}
                        </strong>
                    </p>

                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Guest Name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                    />

                    <input
                        type="email"
                        className="form-control mb-3"
                        placeholder="Guest Email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                    />

                    <button
                        className="btn btn-success"
                        onClick={handleBooking}
                    >
                        Book Now
                    </button>
                </div>


            </div>

        </div>
    );
};

export default BookingPage;
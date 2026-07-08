import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { createAvailability, getAvailability } from "../services/availabilityService";

const Availability = () => {

    const [date, setDate] = useState("");

    const [startTime, setStartTime] = useState("");

    const [endTime, setEndTime] = useState("");

    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(false);
    const [availabilityList, setAvailabilityList] = useState([]);
    const handleAddSlot = () => {

        if (!startTime || !endTime) {
            alert("Please select start and end time");
            return;
        }

        if (startTime >= endTime) {
            alert("End time must be greater than start time");
            return;
        }

        const newSlot = {
            startTime,
            endTime,
        };

        setSlots([
            ...slots,
            newSlot,
        ]);

        setStartTime("");
        setEndTime("");
    };

    const handleSaveAvailability = async () => {
        try {

            if (!date) {
                toast.error("Please select date");
                return;
            }

            if (slots.length === 0) {
                toast.error("Please add at least one slot");
                return;
            }

            setLoading(true);

            const payload = {
                date,
                slots,
            };
            console.log(payload);
            const response = await createAvailability(payload);

            toast.success(response.data.message);
            await loadAvailability();
            setDate("");
            setSlots([]);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);

        }
    };

    const loadAvailability = async () => {
        try {
            const response = await getAvailability();
            setAvailabilityList(response.data.data);
            console.log(response.data);


        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
        loadAvailability();
    }, []);
    return (
        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2>Manage Availability</h2>

                    <hr />

                    <div className="mb-3">

                        <label className="form-label">
                            Date
                        </label>

                        <input
                            type="date"
                            className="form-control"
                            value={date}
                            onChange={(e) =>
                                setDate(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Start Time
                        </label>

                        <input
                            type="time"
                            className="form-control"
                            value={startTime}
                            onChange={(e) =>
                                setStartTime(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            End Time
                        </label>

                        <input
                            type="time"
                            className="form-control"
                            value={endTime}
                            onChange={(e) =>
                                setEndTime(e.target.value)
                            }
                        />

                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleAddSlot}
                    >
                        Add Slot
                    </button>

                    <hr />

                    <h4>Today's Slots</h4>

                    {
                        slots.length === 0 ? (
                            <p>No slots added.</p>
                        ) : (
                            slots.map((slot, index) => (
                                <div
                                    key={index}
                                    className="border rounded p-2 mb-2"
                                >
                                    {slot.startTime} - {slot.endTime}
                                </div>
                            ))
                        )
                    }

                    <button
                        className="btn btn-success mt-3"
                        onClick={handleSaveAvailability}
                        disabled={loading}
                    >
                        {loading
                            ? "Saving..."
                            : "Save Availability"}
                    </button>
                    <hr />

                    <h3>My Availability</h3>

                    {availabilityList.length === 0 ? (
                        <p>No availability found.</p>
                    ) : (
                        availabilityList.map((day) => (
                            <div key={day._id} className="card mt-3">
                                <div className="card-body">
                                    <h5>{new Date(day.date).toLocaleDateString()}</h5>

                                    {day.slots.map((slot, index) => (
                                        <p key={index}>
                                            {slot.startTime} - {slot.endTime}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>

            </div>

        </div>
    );
};


export default Availability;


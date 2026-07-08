import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getDashboardStats } from "../services/bookingService";
import { getUser, removeToken, removeUser } from "../utils/storage";
import { toast } from "react-toastify";
const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalBookings: 0,
        confirmedBookings: 0,
        cancelledBookings: 0,
    });
    const user = getUser();

    const handleLogout = () => {
        removeToken();
        removeUser();

        toast.success("Logged out successfully");

        navigate("/");
    };


    const loadStats = async () => {
        try {
            const response = await getDashboardStats();
            console.log("API RESPONSE:", response);
            console.log("STATS DATA:", response.data);
            setStats(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadStats();
    }, []);
    return (
        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2>Dashboard</h2>

                    <hr />

                    <div className="row mt-4">
                        <div className="col-md-4">
                            <div className="card text-center shadow mb-4">
                                <div className="card-body">
                                    <h5>Total Bookings</h5>
                                    <h2>{stats.totalBookings}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card text-center shadow">
                                <div className="card-body">
                                    <h5>Confirmed</h5>
                                    <h2>{stats.confirmedBookings}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card text-center shadow">
                                <div className="card-body">
                                    <h5>Cancelled</h5>
                                    <h2>{stats.cancelledBookings}</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <h4>Welcome, {user?.name}</h4>

                    <p>
                        <strong>Email:</strong> {user?.email}
                    </p>

                    <p>
                        <strong>Booking Link:</strong>
                        <br />
                        http://localhost:3000/book/{user?.bookingLink}
                    </p>

                    <div className="mt-4">

                        <Link
                            to="/availability"
                            className="btn btn-primary me-2"
                        >
                            Manage Availability
                        </Link>

                        <Link
                            to="/my-bookings"
                            className="btn btn-success me-2"
                        >
                            My Bookings
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="btn btn-danger"
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Dashboard;


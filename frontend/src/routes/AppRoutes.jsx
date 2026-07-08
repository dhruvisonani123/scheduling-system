import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "../pages/Register";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Availability from "../pages/Availability";
import BookingPage from "../pages/BookingPage";
import BookingSuccess from "../pages/BookingSuccess";
import NotFound from "../pages/NotFound";
import PrivateRoute from "../components/PrivateRoute";
import MyBookings from "../pages/MyBookings";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const AppRoutes = () => {
    return (
        <BrowserRouter>
         <ToastContainer />
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />

                <Route
                    path="/availability"
                    element={
                        <PrivateRoute>
                            <Availability />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/my-bookings"
                    element={<PrivateRoute><MyBookings /></PrivateRoute>}
                />
                <Route
                    path="/book/:bookingLink"
                    element={<BookingPage />}
                />

                <Route
                    path="/booking-success"
                    element={<BookingSuccess />}
                />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
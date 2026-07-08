const express = require("express");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

const {
    getBookingPage,
    createBooking,
    getMyBookings,
    cancelBooking,
    getDashboardStats,
} = require("../controllers/bookingController");

// Protected Routes
router.get("/", protect, getMyBookings);

router.get("/dashboard-stats", protect, getDashboardStats);

router.put("/:bookingId/cancel", protect, cancelBooking);

// Public Routes
router.post("/:bookingLink", createBooking);

router.get("/:bookingLink", getBookingPage);

module.exports = router;
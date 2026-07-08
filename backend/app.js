const express = require("express");
const cors = require("cors");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorMiddleware");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const availabilityRoutes = require("./routes/availabilityRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use("/api/auth",authRoutes);
app.use("/api/users", userRoutes); 
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Scheduling System API Running Successfully 🚀",
    });
});
app.use("/api/book", bookingRoutes);
app.use(
    "/api/availability",
    availabilityRoutes
);
app.use("/api/bookings", bookingRoutes);
// 404 Middleware
app.use(notFound);

// Global Error Middleware
app.use(errorHandler);

module.exports = app;
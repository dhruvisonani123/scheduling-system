const User = require("../models/User");
const Availability = require("../models/Availability");
const Booking = require("../models/Booking");

const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");
const HTTP_STATUS = require("../constants/httpStatus");

const { generateSlots } = require("../utils/slotGenerator");
const protect = require("../middleware/authMiddleware");
// ===================================================
// GET Public Booking Page
// GET /api/book/:bookingLink
// ===================================================
const getBookingPage = async (req, res, next) => {
    try {
        const { bookingLink } = req.params;

        // Find Host
        const user = await User.findOne({ bookingLink }).select(
            "name bookingLink"
        );

        if (!user) {
            throw new ApiError(
                HTTP_STATUS.NOT_FOUND,
                "Invalid booking link"
            );
        }

        // Get Availability
        const availability = await Availability.find({
            user: user._id,
        }).sort({ date: 1 });

        // Generate Dynamic Slots
        const availableSlots = availability.map((day) => {
            let slots = [];

            day.slots.forEach((slot) => {
                slots.push(
                    ...generateSlots(
                        slot.startTime,
                        slot.endTime,
                        30
                    )
                );
            });

            return {
                date: day.date,
                slots,
            };
        });

        return res.status(HTTP_STATUS.OK).json(
            new ApiResponse(
                true,
                "Booking page fetched successfully",
                {
                    host: {
                        id: user._id,
                        name: user.name,
                        bookingLink: user.bookingLink,
                    },
                    availableSlots,
                }
            )
        );
    } catch (error) {
        next(error);
    }
};

// ===================================================
// CREATE BOOKING
// POST /api/book/:bookingLink
// ===================================================

const createBooking = async (req, res, next) => {
    try {
        const { bookingLink } = req.params;

        const {
            guestName,
            guestEmail,
            date,
            startTime,
            endTime,
        } = req.body;

        // Basic Validation
        if (
            !guestName ||
            !guestEmail ||
            !date ||
            !startTime ||
            !endTime
        ) {
            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "All fields are required"
            );
        }

        // Find Host
        const user = await User.findOne({ bookingLink });

        if (!user) {
            throw new ApiError(
                HTTP_STATUS.NOT_FOUND,
                "Invalid booking link"
            );
        }

        // Find availability for selected date
        const availability = await Availability.findOne({
            user: user._id,
            date: new Date(date),
        });

        if (!availability) {
            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "Host is not available on selected date"
            );
        }

        // Check if selected slot exists
        let slotFound = false;

        availability.slots.forEach((slot) => {
            const generatedSlots = generateSlots(
                slot.startTime,
                slot.endTime,
                30
            );

            generatedSlots.forEach((generatedSlot) => {
                if (
                    generatedSlot.startTime === startTime &&
                    generatedSlot.endTime === endTime
                ) {
                    slotFound = true;
                }
            });
        });

        if (!slotFound) {
            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "Selected slot is not available"
            );
        }
        // Check if slot is already booked
        const existingBooking = await Booking.findOne({
            user: user._id,
            date: new Date(date),
            startTime,
            endTime,
            status: "confirmed",
        });

        if (existingBooking) {
            throw new ApiError(
                HTTP_STATUS.CONFLICT,
                "This slot is already booked"
            );
        }
        // Save booking
        const booking = await Booking.create({
            user: user._id,
            guestName,
            guestEmail,
            date,
            startTime,
            endTime,
        });

        return res.status(HTTP_STATUS.CREATED).json(
            new ApiResponse(
                true,
                "Booking created successfully",
                booking
            )
        );
    } catch (error) {
        next(error);
    }
};
// ===================================================
// GET MY BOOKINGS
// GET /api/book
// ===================================================

const getMyBookings = async (req, res, next) => {
    try {

        const bookings = await Booking.find({
            user: req.user._id,
        }).sort({
            date: 1,
            startTime: 1,
        });

        return res.status(HTTP_STATUS.OK).json(

            new ApiResponse(

                true,

                "Bookings fetched successfully",

                bookings

            )

        );

    } catch (error) {

        next(error);

    }
};

// ===================================================
// CANCEL BOOKING
// PUT /api/book/:bookingId/cancel
// ===================================================

const cancelBooking = async (req, res, next) => {
  try {

    const { bookingId } = req.params;

    const booking = await Booking.findOne({
      _id: bookingId,
      user: req.user._id,
    });

    if (!booking) {
      throw new ApiError(
        HTTP_STATUS.NOT_FOUND,
        "Booking not found"
      );
    }

    if (booking.status === "cancelled") {
      throw new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        "Booking is already cancelled"
      );
    }

    booking.status = "cancelled";

    await booking.save();

    return res.status(HTTP_STATUS.OK).json(
      new ApiResponse(
        true,
        "Booking cancelled successfully",
        booking
      )
    );

  } catch (error) {
    next(error);
  }
};

const getDashboardStats = async (req, res, next) => {
    try {
        const totalBookings = await Booking.countDocuments({
            user: req.user._id,
        });

        const confirmedBookings = await Booking.countDocuments({
            user: req.user._id,
            status: "confirmed",
        });

        const cancelledBookings = await Booking.countDocuments({
            user: req.user._id,
            status: "cancelled",
        });

        res.status(200).json({
            success: true,
            data: {
                totalBookings,
                confirmedBookings,
                cancelledBookings,
            },
        });
    } catch (error) {
        next(error);
    }
};
module.exports = {
    getBookingPage,
    createBooking,
    getMyBookings,
    cancelBooking,
    getDashboardStats,
};
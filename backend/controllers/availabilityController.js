const Availability = require("../models/Availability");
const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");
const HTTP_STATUS = require("../constants/httpStatus");
const { convertTimeToMinutes } = require("../utils/timeUtils");

// ===============================
// Create Availability
// ===============================
const createAvailability = async (req, res, next) => {
    try {
        const { date, slots } = req.body;

        // Logged in user
        const userId = req.user._id;

        // ----------------------------
        // Basic Validation
        // ----------------------------
        if (!date) {
            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "Date is required"
            );
        }

        if (!slots || !Array.isArray(slots) || slots.length === 0) {
            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "At least one slot is required"
            );
        }

        // ----------------------------
        // Duplicate Date Check
        // ----------------------------
        const existingAvailability = await Availability.findOne({
            user: userId,
            date: new Date(date),
        });

        if (existingAvailability) {
            throw new ApiError(
                HTTP_STATUS.CONFLICT,
                "Availability already exists for this date"
            );
        }

        // ----------------------------
        // Time Validation
        // ----------------------------
        const formattedSlots = slots.map((slot) => ({
            startTime: slot.startTime.trim(),
            endTime: slot.endTime.trim(),
        }));

        formattedSlots.sort((a, b) => {
            return (
                convertTimeToMinutes(a.startTime) -
                convertTimeToMinutes(b.startTime)
            );
        });

        for (let i = 0; i < formattedSlots.length; i++) {
            const start = convertTimeToMinutes(
                formattedSlots[i].startTime
            );

            const end = convertTimeToMinutes(
                formattedSlots[i].endTime
            );

            if (start >= end) {
                throw new ApiError(
                    HTTP_STATUS.BAD_REQUEST,
                    `Invalid slot (${formattedSlots[i].startTime} - ${formattedSlots[i].endTime})`
                );
            }

            // Overlapping Check
            if (i > 0) {
                const previousEnd = convertTimeToMinutes(
                    formattedSlots[i - 1].endTime
                );

                if (start < previousEnd) {
                    throw new ApiError(
                        HTTP_STATUS.BAD_REQUEST,
                        "Overlapping slots are not allowed"
                    );
                }
            }
        }

        // ----------------------------
        // Save Availability
        // ----------------------------
        const availability = await Availability.create({
            user: userId,
            date,
            slots: formattedSlots,
        });

        return res.status(HTTP_STATUS.CREATED).json(
            new ApiResponse(
                true,
                "Availability created successfully",
                availability
            )
        );
    } catch (error) {
        next(error);
    }
};

// ===============================
// Get Logged In User Availability
// ===============================
const getMyAvailability = async (req, res, next) => {
    try {
        const availability = await Availability.find({
            user: req.user._id,
        }).sort({ date: 1 });

        return res.status(HTTP_STATUS.OK).json(
            new ApiResponse(
                true,
                "Availability fetched successfully",
                availability
            )
        );
    } catch (error) {
        next(error);
    }
};

const updateAvailability = async (req, res, next) => {
    try {
        return res.status(200).json({
            success: true,
            message: "Update Availability API Working",
        });
    } catch (error) {
        next(error);
    }
};
module.exports = {
    createAvailability,
    getMyAvailability,
    updateAvailability,
};
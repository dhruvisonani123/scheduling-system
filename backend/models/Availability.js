const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    startTime: {
      type: String,
      required: [true, "Start time is required"],
      trim: true,
    },

    endTime: {
      type: String,
      required: [true, "End time is required"],
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const availabilitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: Date,
      required: [true, "Date is required"],
    },

    slots: {
      type: [slotSchema],
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "At least one slot is required",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Availability",
  availabilitySchema
);
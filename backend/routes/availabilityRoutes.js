const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createAvailability,
  getMyAvailability,
  updateAvailability,
} = require("../controllers/availabilityController");

router.post("/", protect, createAvailability);

router.get("/", protect, getMyAvailability);

router.put("/:id", protect, updateAvailability);

module.exports = router;
const { convertTimeToMinutes } = require("./timeUtils");

// Convert minutes back to HH:mm format
const convertMinutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

// Generate slots
const generateSlots = (startTime, endTime, duration = 30) => {
  const slots = [];

  let start = convertTimeToMinutes(startTime);
  const end = convertTimeToMinutes(endTime);

  while (start + duration <= end) {
    slots.push({
      startTime: convertMinutesToTime(start),
      endTime: convertMinutesToTime(start + duration),
    });

    start += duration;
  }

  return slots;
};

module.exports = {
  generateSlots,
};
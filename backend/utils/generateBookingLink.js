const crypto = require("crypto");

const generateBookingLink = (name) => {

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");


  const randomString = crypto
    .randomBytes(3)
    .toString("hex");


  return `${slug}-${randomString}`;
};


module.exports = generateBookingLink;
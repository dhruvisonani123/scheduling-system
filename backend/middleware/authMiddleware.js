const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/apiError");
const HTTP_STATUS = require("../constants/httpStatus");

const protect = async (req, res, next) => {
    try {
        let token;

        // Check Authorization Header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            throw new ApiError(
                HTTP_STATUS.UNAUTHORIZED,
                "Access denied. Token is missing."
            );
        }

        // Verify Token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find User
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            throw new ApiError(
                HTTP_STATUS.UNAUTHORIZED,
                "User not found."
            );
        }

        // Attach user to request
        req.user = user;

        next();
    } catch (error) {
        return next(
            new ApiError(
                HTTP_STATUS.UNAUTHORIZED,
                "Invalid or expired token"
            )
        );
    }
};

module.exports = protect;
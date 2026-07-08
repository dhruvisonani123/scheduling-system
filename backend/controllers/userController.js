const ApiResponse = require("../utils/apiResponse");
const HTTP_STATUS = require("../constants/httpStatus");

const getProfile = (req, res) => {
    return res.status(HTTP_STATUS.OK).json(
        new ApiResponse(
            true,
            "Profile fetched successfully",
            req.user
        )
    );
};

module.exports = {
    getProfile
};
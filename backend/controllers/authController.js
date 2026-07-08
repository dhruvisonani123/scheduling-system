const bcrypt = require("bcryptjs");

const User = require("../models/User");

const generateBookingLink = require("../utils/generateBookingLink");

const ApiResponse = require("../utils/apiResponse");

const ApiError = require("../utils/apiError");

const HTTP_STATUS = require("../constants/httpStatus");
const generateToken = require("../utils/generateToken");

// Register User
const registerUser = async (req, res, next) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        // Basic Validation
        if (!name || !email || !password) {
            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "Name, email and password are required"
            );
        }


        // Check existing user
        const existingUser = await User.findOne({
            email
        });


        if (existingUser) {
            throw new ApiError(
                HTTP_STATUS.CONFLICT,
                "Email already registered"
            );
        }


        // Password Hashing
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        // Generate Booking Link
        const bookingLink = generateBookingLink(name);



        // Create User
        const user = await User.create({

            name,

            email,

            password: hashedPassword,

            bookingLink

        });



        return res
        .status(HTTP_STATUS.CREATED)
        .json(
            new ApiResponse(
                true,
                "User registered successfully",
                {
                    name:user.name,
                    email:user.email,
                    bookingLink:user.bookingLink
                }
            )
        );


    } catch(error){

        next(error);

    }

};

const loginUser = async (req, res, next) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            throw new ApiError(
                HTTP_STATUS.BAD_REQUEST,
                "Email and password are required"
            );

        }

        const user = await User.findOne({ email });

        if (!user) {

            throw new ApiError(
                HTTP_STATUS.UNAUTHORIZED,
                "Invalid email or password"
            );

        }

        const isPasswordMatched = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordMatched) {

            throw new ApiError(
                HTTP_STATUS.UNAUTHORIZED,
                "Invalid email or password"
            );

        }

        const token = generateToken(user._id);

        return res.status(HTTP_STATUS.OK).json(

            new ApiResponse(

                true,

                "Login Successful",

                {

                    token,

                    user: {

                        id: user._id,

                        name: user.name,

                        email: user.email,

                        bookingLink: user.bookingLink

                    }

                }

            )

        );

    }

    catch (error) {

        next(error);

    }

};


module.exports = {
    registerUser,
    loginUser
};
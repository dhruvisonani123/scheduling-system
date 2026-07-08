import axios from "axios";
import { getToken } from "../utils/storage";


export const getDashboardStats = async () => {

    const response = await axios.get(
        "http://localhost:5000/api/bookings/dashboard-stats",
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return response.data;
};
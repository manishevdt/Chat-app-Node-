import axios from "axios";

export const axiosInstance = axios.create({
    baseURL:"http://localhost:5001/api",
    // we have to send very cookies in single request
    withCredentials: true
}) 
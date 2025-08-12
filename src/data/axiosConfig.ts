import axios from "axios";

const axiosConfig = {
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "x-auth-token": import.meta.env.VITE_TOKEN
  }
};
export const axiosInstance = axios.create(axiosConfig);
import axios from "axios";

// Set REACT_APP_API_URL at build time to point at another backend.
const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

export const axiosConfig = axios.create({
  baseURL: BASE_URL,
});

export const axiosPrivate = axios.create({
  baseURL: BASE_URL,
});

axiosPrivate.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

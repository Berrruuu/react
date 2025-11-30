import axios from "axios";

export const API_URL = "http://localhost:8000/api";

// api.js
export const api = axios.create({
  baseURL: "http://localhost:8000/api",
});


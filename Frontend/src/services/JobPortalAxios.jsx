/* eslint-disable react-refresh/only-export-components */
import axios from "axios";

export const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

const API = axios.create({
  baseURL: BASE_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getResumeUrl = (resumePath) => {
  if (!resumePath) return "";
  if (resumePath.startsWith("http://") || resumePath.startsWith("https://")) {
    return resumePath;
  }
  return `${BASE_URL}${resumePath}`;
};

// Auth APIs
export const registerUser = (data) => API.post("/api/auth/register", data);
export const loginUser = (data) => API.post("/api/auth/login", data);
export const getCurrentUser = () => API.get("/api/auth/me");
export const logoutUser = () => API.post("/api/auth/logout");
export const updateProfile = (data) => API.put("/api/auth/profile", data);

// Job APIs
export const getAllJobs = (params) => API.get("/api/job", { params });
export const getJobById = (id) => API.get(`/api/job/${id}`);
export const addJob = (data) => API.post("/api/job", data);
export const getMyJobs = () => API.get("/api/job/myjobs");
export const updateJob = (id, data) => API.put(`/api/job/${id}`, data);
export const deleteJob = (id) => API.delete(`/api/job/${id}`);

// Application APIs
export const applyJob = (data) => API.post("/api/application", data);
export const getMyApplications = () => API.get("/api/application/my-application");
export const getJobApplications = (jobId) =>
  API.get(`/api/application/job/${jobId}`);
export const updateApplicationStatus = (id, status) =>
  API.put(`/api/application/${id}/status`, { status });

// Admin APIs
export const getAdminUsers = (params) =>
  API.get("/api/admin/users", { params });
export const deleteAdminUser = (id) => API.delete(`/api/admin/users/${id}`);
export const getAllApplications = () => API.get("/api/admin/applications");
export const deleteAdminJob = (id) => API.delete(`/api/admin/job/${id}`);

export default API;
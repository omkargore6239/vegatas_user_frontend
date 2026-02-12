import axios from "axios";

// Base URL from environment variable
const API_BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:8081";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor to add auth token if needed
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.data);
    } else if (error.request) {
      console.error("Network Error:", error.request);
    } else {
      console.error("Error:", error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Fetch active vehicle types from the backend
 * @returns {Promise} Promise resolving to vehicle types data
 */
export const getActiveVehicleTypes = async () => {
  try {
    const response = await apiClient.get("/api/vehicle-types/active");
    return response.data;
  } catch (error) {
    console.error("Error fetching active vehicle types:", error);
    throw error;
  }
};

/**
 * Fetch active categories from the backend
 * @returns {Promise} Promise resolving to categories data
 */
export const getActiveCategories = async () => {
  try {
    const response = await apiClient.get("/api/categories/active");
    return response.data;
  } catch (error) {
    console.error("Error fetching active categories:", error);
    throw error;
  }
};

/**
 * Fetch active brands from the backend
 * @returns {Promise} Promise resolving to brands data
 */
export const getActiveBrands = async () => {
  try {
    const response = await apiClient.get("/api/brands/active");
    return response.data;
  } catch (error) {
    console.error("Error fetching active brands:", error);
    throw error;
  }
};

/**
 * Fetch active models from the backend
 * @returns {Promise} Promise resolving to models data
 */
export const getActiveModels = async () => {
  try {
    const response = await apiClient.get("/api/models/active");
    return response.data;
  } catch (error) {
    console.error("Error fetching active models:", error);
    throw error;
  }
};



export const getModelsByBrand = async (brandId) => {
  try {
    // Pass brandId as query param, if present
    const url = brandId
      ? `/api/models/active?brandId=${brandId}`
      : `/api/models/active`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching models by brand:", error);
    throw error;
  }
};

/**
 * Submit bike listing
 * @param {Object} bikeData - Bike listing data
 * @returns {Promise} Promise resolving to submission result
 */
export const submitBikeListing = async (bikeData) => {
  try {
    const response = await apiClient.post("/api/bikes/listing", bikeData);
    return response.data;
  } catch (error) {
    console.error("Error submitting bike listing:", error);
    throw error;
  }
};

/**
 * Upload bike images
 * @param {FormData} formData - Form data containing images
 * @returns {Promise} Promise resolving to upload result
 */
export const uploadBikeImages = async (formData) => {
  try {
    const response = await apiClient.post("/api/bikes/images", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error uploading bike images:", error);
    throw error;
  }
};

export default {
  getActiveVehicleTypes,
  getActiveCategories,
  getActiveBrands,
  getActiveModels,
  getModelsByBrand,
  submitBikeListing,
  uploadBikeImages,
};
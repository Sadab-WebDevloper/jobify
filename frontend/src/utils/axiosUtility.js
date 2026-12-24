import axios from "axios";
import { store } from "../redux/store.js";
import { setAuthUser, setToken } from "../redux/authSlice.js";

let BASEURI = import.meta.env.VITE_BASEURI || "http://localhost:8000/api/v1/";
if (!BASEURI.startsWith("http")) BASEURI = `https://${BASEURI}`;
if (!BASEURI.endsWith("/")) BASEURI = `${BASEURI}/`;
if (!BASEURI.includes("/api/v1/")) BASEURI = `${BASEURI}api/v1/`;

const apiClient = axios.create({
  baseURL: BASEURI,
  withCredentials: true,
});

// Add an interceptor to globally handle 401 Unauthorized responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear the user state when token expires
      store.dispatch(setAuthUser(null));
      store.dispatch(setToken(""));
      // The HomeProtectedRoute or AuthRedirect component will automatically navigate to /login
    }
    return Promise.reject(error);
  }
);

/**
 * Utility function to make API requests.
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE).
 * @param {string} endpoint - The API endpoint.
 * @param {object} data - The request body (for POST and PUT).
 * @param {string} token - The authorization token (optional).
 * @returns {Promise<Object>} - The response data from the API.
 */
const apiRequest = async (method, endpoint, data = {}, token = "") => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  try {
    const response = await apiClient({
      method,
      url: endpoint,
      data,
      headers,
    });
    return response;
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
};

export default apiRequest;

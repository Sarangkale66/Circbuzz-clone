import axios from "axios"
import { API_URL } from "../utils/env.js"

const api = axios.create({
  baseURL: API_URL+"/api",
  withCredentials: true
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const errMessage = error.response?.data?.message
    const errSuccess = error.response?.data?.success
    const errStatusCode = error.response?.status;

    if(errSuccess) return Promise.reject(error);

    const redirectToLoginPage = () => {
      if(window.location.pathname !== '/login' && window.location.pathname.startsWith('/admin')){
        window.location.href = "/login";
      }
    }

    if(errMessage === 'Access token expired') {
      if(errStatusCode !== 401 || originalRequest._retry) return Promise.reject(error);
      originalRequest._retry = true;

      try {
        await axios.get(`${API_URL}/auth/refreshToken`, { withCredentials:true });
        return api(originalRequest)
      } catch (err) {
        redirectToLoginPage();
        return Promise.reject(err);
      }
    }

    if(errMessage === "Refresh token expired" ) {
      redirectToLoginPage();
    }

    return Promise.reject(error);
  }
)

export default api;
import axios from "axios";
import { toast } from "react-toastify";



const axiosInstance=axios.create({
    baseURL:"http://localhost:8088/api"
})

//intercepts the request and add token to request
axiosInstance.interceptors.request.use((config)=>{
    const skipAuth = ["/auth/login", "/auth/register"];
    const token=localStorage.getItem("token");
   if (!skipAuth.some((endpoint) => config.url.includes(endpoint))) {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
}
  return config;
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // No response from server 
    if (!error.response) {
      if (error.message === "Network Error") {
        toast.error("Unable to connect to the server. Please try again later.");
      }
      return Promise.reject({
        message: "Unable to connect to the server. Please try again later.",
      });
    }

    
    const status = error.response.status;

    // Handle 401 — Unauthorized
    if (status === 401) {
      toast.error("Session expired. Please log in again.");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    //  Handle 403 — Forbidden
    else if (status === 403) {
      toast.error("Acess denied");
   
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
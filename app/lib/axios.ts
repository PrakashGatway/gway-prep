import axios from "axios";

const mode = "production";
const getBaseURL = () => {
  if (typeof window !== "undefined") {
    return "/api";
  }

  return mode == "production"
    ? "https://www.ooshasprep.com/api"
    : "http://localhost:3000/api";
};

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        window.location.href = "/admin";
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;




// import axios from "axios";

// let mode = "dev" ;
// const getBaseURL = () => {
//   if (mode === "dev") {
//     return "http://localhost:3000/api";
//   }
//   return `https://www.ooshasprep.com/api`;
// };

// const axiosInstance = axios.create({
//   baseURL: getBaseURL(),
//   timeout: 30000,
//   headers: {
//     "Content-Type": "application/json",
//   },
//   withCredentials: true,
// });

// // ✅ Request Interceptor
// axiosInstance.interceptors.request.use((config) => {
//   if (typeof window !== "undefined") {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//   }
//   return config;
// });

// // ✅ Response Interceptor
// axiosInstance.interceptors.response.use(
//   (res) => res,
//   (error) => {
//     if (error.response?.status === 401 && typeof window !== "undefined") {
//       localStorage.removeItem("token");
//       window.location.href = "/admin";
//     }
//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;

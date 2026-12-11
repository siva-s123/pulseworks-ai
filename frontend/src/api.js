import axios from "axios"
let apiUrl = import.meta.env.VITE_API_URL;
const api = axios.create({ apiUrl })
// runs before every request: attach the token if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
// runs on every response: a 401 means the token is missing or expired
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(err)
  }
)
export default api
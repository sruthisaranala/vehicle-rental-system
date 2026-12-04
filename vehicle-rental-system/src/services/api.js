import axios from "axios";
const api = axios.create({
 baseURL: " https://vehicle-backend-1-t828.onrender.com"
});
export default api;
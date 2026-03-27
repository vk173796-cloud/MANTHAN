import axios from 'axios';

// Create an instance of Axios
const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Base URL for backend APIs
});

export default api;
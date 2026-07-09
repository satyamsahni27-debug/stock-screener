import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // आपका बैकएंड URL
});

// हर रिक्वेस्ट के साथ JWT टोकन भेजने के लिए Interceptor
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
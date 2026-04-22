import axios from 'axios';
const API = axios.create({ baseURL: 'https://mern-item-manager-backend.onrender.com' });
export const getItems = () => API.get('/items');
export const addItem = (data) => API.post('/items', data);
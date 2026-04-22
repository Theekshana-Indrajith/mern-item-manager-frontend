import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000' });
export const getItems = () => API.get('/items');
export const addItem = (data) => API.post('/items', data);
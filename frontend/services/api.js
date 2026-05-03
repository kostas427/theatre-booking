import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';

const API_URL = Platform.OS === 'web'
    ? 'http://localhost:3000'
    : 'http://192.168.2.8:3000';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
    let token;
    if (Platform.OS === 'web') {
        token = localStorage.getItem('token');
    } else {
        token = await AsyncStorage.getItem('token');
    }
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const register = (name, email, password) =>
    api.post('/auth/register', { name, email, password });

export const login = (email, password) =>
    api.post('/auth/login', { email, password });

export const getTheatres = () =>
    api.get('/theatres');

export const getShows = (theatreId, title) =>
    api.get('/shows', { params: { theatreId, title } });

export const getShowtimes = (showId) =>
    api.get(`/shows/${showId}/showtimes`);

export const getTicketCategories = (showtimeId) =>
    api.get(`/shows/showtimes/${showtimeId}/categories`);

export const createReservation = (showtime_id, items) =>
    api.post('/reservations', { showtime_id, items });

export const getUserReservations = () =>
    api.get('/reservations/my');

export const cancelReservation = (id) =>
    api.put(`/reservations/${id}/cancel`);
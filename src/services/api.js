import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the auth token if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            // Assuming the backend might use Bearer token in the future, 
            // but for now, based on the code, it seems to rely on session or just simple checks.
            // However, standard practice is Bearer token.
            // If the backend doesn't use token auth yet, this won't hurt.
            // config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const authService = {
    login: (data) => api.post('/user/login', data),
    register: (data) => api.post('/user', data),
    getProfile: (userId) => api.get(`/user/${userId}`),
    updateProfile: (userId, data) => api.put(`/user/profile/${userId}`, data),
    updatePassword: (userId, data) => api.put(`/user/password_up/${userId}`, data),
};

export const postService = {
    getAll: () => api.get('/post'),
    getOne: (id) => api.get(`/post/${id}`),
    create: (data) => api.post('/post', data),
    update: (id, data) => api.put(`/post/${id}`, data),
    delete: (id) => api.delete(`/post/${id}`),
};

export const predictService = {
    predict: (formData) => api.post('/predict', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    }),
};

export default api;

// api/service.js
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        // If error is 401 and we haven't tried to refresh yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                const refreshToken = localStorage.getItem('refresh_token');
                if (!refreshToken) {
                    throw new Error('No refresh token');
                }
                
                // Try to refresh the token
                const response = await axios.post(`${API_URL}accounts/token/refresh/`, {
                    refresh: refreshToken
                });
                
                const { access } = response.data;
                
                // Save new token
                localStorage.setItem('access_token', access);
                
                // Update the authorization header
                api.defaults.headers.common['Authorization'] = `Bearer ${access}`;
                originalRequest.headers['Authorization'] = `Bearer ${access}`;
                
                // Retry the original request
                return api(originalRequest);
            } catch (refreshError) {
                // Refresh failed, logout user
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        
        return Promise.reject(error);
    }
);

// Auth API methods
export const authAPI = {
    register: (data) => api.post('accounts/register/', data),
    login: (data) => api.post('accounts/login/', data),
    logout: () => api.post('accounts/logout/'),
    getProfile: () => api.get('accounts/profile/'),
    updateProfile: (data) => api.put('accounts/profile/', data),
    changePassword: (data) => api.post('accounts/change-password/', data),
};

// Products API methods
export const productsAPI = {
    getAllProducts: (params) => api.get('products/', { params }),
    getProduct: (id) => api.get(`products/${id}/`),
    createProduct: (data) => api.post('products/', data),
    updateProduct: (id, data) => api.put(`products/${id}/`, data),
    deleteProduct: (id) => api.delete(`products/${id}/`),
};

// Cart API methods
export const cartAPI = {
    getCart: () => api.get('cart/'),
    addToCart: (data) => api.post('cart/items/', data),
    updateCartItem: (id, data) => api.put(`cart/items/${id}/`, data),
    removeFromCart: (id) => api.delete(`cart/items/${id}/`),
    clearCart: () => api.delete('cart/clear/'),
};

export default api;
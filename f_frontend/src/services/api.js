// services/api.js
import axios from 'axios';

// Base URL for Django
const BASE_URL = 'http://127.0.0.1:8000';

// ========== MAIN API INSTANCE ==========
const API = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Add token to requests
// Add this to your api.js for debugging
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access') || localStorage.getItem('access');
        if (token) {
            console.log('🔐 Sending JWT token with request:', {
                endpoint: config.url,
                token: token.substring(0, 20) + '...' // Show first 20 chars
            });
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle token refresh
API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                // FIX: Use the correct refresh token key
                const refreshToken = localStorage.getItem('refresh') || localStorage.getItem('refresh');
                
                if (!refreshToken) {
                    throw new Error('No refresh token');
                }
                
                const response = await axios.post(
                    `${BASE_URL}/accounts/token/refresh/`,
                    { refresh: refreshToken }
                );
                
                const newAccessToken = response.data.access;
                // FIX: Store with consistent key
                localStorage.setItem('access_token', newAccessToken);
                
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return API(originalRequest);
            } catch (refreshError) {
                // Redirect to login if refresh fails
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('access');
                localStorage.removeItem('refresh');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

// ========== AUTH FUNCTIONS ==========
// These will work with JWT if your Django returns {access, refresh} tokens
export const register = (data) => API.post('accounts/register/', data);
export const login = (data) => API.post('accounts/login/', data);
export const logout = () => {
    // FIX: Use correct key
    const refreshToken = localStorage.getItem('refresh_token') || localStorage.getItem('refresh');
    return API.post('accounts/logout/', { refresh_token: refreshToken })
        .finally(() => {
            // Clear all possible token keys
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            localStorage.removeItem('user');
        });
};
export const getProfile = () => API.get('accounts/profile/');
export const updateProfile = (data) => API.put('accounts/profile/', data);
export const changePassword = (data) => API.post('accounts/change-password/', data);

// ========== CART API FUNCTIONS ==========
// In api.js, update cart endpoints:

// ========== CART API FUNCTIONS ==========
export const getCart = () => API.get("/api/cart/");
export const addToCartAPI = (productId, quantity) =>
  API.post("/api/cart/add/", { product_id: productId, quantity });

export const updateCartItemAPI = (productId, quantity) =>
  API.post("/api/cart/update/", { product_id: productId, quantity });

export const removeFromCartAPI = (productId) =>
  API.post("/api/cart/remove/", { product_id: productId });

export const clearCartAPI = () =>
  API.post("/api/cart/clear/");


// ========== HELPER FUNCTIONS ==========
export const setAuthTokens = (tokens) => {
    // Store with both keys for compatibility
    if (tokens.access) {
        localStorage.setItem('access_token', tokens.access);
        localStorage.setItem('access', tokens.access);
    }
    if (tokens.refresh) {
        localStorage.setItem('refresh_token', tokens.refresh);
        localStorage.setItem('refresh', tokens.refresh);
    }
};

export const getAccessToken = () => 
    localStorage.getItem('access_token') || localStorage.getItem('access');
export const isAuthenticated = () => !!getAccessToken();
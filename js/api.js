/* ============================================
   API.JS - Backend-Ready API Integration Module
   Professional API Service Layer
   ============================================ */

/**
 * API Configuration
 * Centralized API settings for easy backend integration
 */
const API_CONFIG = {
    baseURL: 'https://api.realestate.com', // Replace with actual API URL
    version: 'v1',
    timeout: 10000,
    retryAttempts: 3,
    retryDelay: 1000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

/**
 * API Endpoints Configuration
 */
const ENDPOINTS = {
    properties: '/properties',
    propertyById: '/properties/:id',
    search: '/properties/search',
    favorites: '/users/:userId/favorites',
    viewings: '/viewings',
    contact: '/contact',
    auth: {
        login: '/auth/login',
        register: '/auth/register',
        logout: '/auth/logout',
        refresh: '/auth/refresh'
    },
    user: {
        profile: '/users/profile',
        update: '/users/:userId',
        documents: '/users/:userId/documents'
    }
};

/**
 * API Service Class
 * Handles all HTTP requests with error handling and retry logic
 */
class APIService {
    constructor() {
        this.baseURL = `${API_CONFIG.baseURL}/${API_CONFIG.version}`;
        this.token = localStorage.getItem('authToken') || null;
    }

    /**
     * Set authentication token
     * @param {string} token - JWT token
     */
    setToken(token) {
        this.token = token;
        localStorage.setItem('authToken', token);
    }

    /**
     * Clear authentication token
     */
    clearToken() {
        this.token = null;
        localStorage.removeItem('authToken');
    }

    /**
     * Get headers with optional authentication
     * @returns {Object} - Request headers
     */
    getHeaders() {
        const headers = { ...API_CONFIG.headers };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    /**
     * Generic fetch wrapper with error handling
     * @param {string} endpoint - API endpoint
     * @param {Object} options - Fetch options
     * @returns {Promise} - Response data
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            ...options,
            headers: {
                ...this.getHeaders(),
                ...options.headers
            }
        };

        // Add timeout using AbortController
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
        config.signal = controller.signal;

        try {
            const response = await fetch(url, config);
            clearTimeout(timeoutId);

            if (!response.ok) {
                throw await this.handleError(response);
            }

            return await response.json();
        } catch (error) {
            clearTimeout(timeoutId);
            
            if (error.name === 'AbortError') {
                throw new Error('Request timeout - please try again');
            }
            
            throw error;
        }
    }

    /**
     * Handle API errors
     * @param {Response} response - Fetch response
     * @returns {Error} - Formatted error
     */
    async handleError(response) {
        let message = 'An error occurred';
        
        try {
            const data = await response.json();
            message = data.message || data.error || message;
        } catch (e) {
            message = response.statusText || message;
        }

        const error = new Error(message);
        error.status = response.status;
        error.statusText = response.statusText;

        // Handle specific status codes
        switch (response.status) {
            case 401:
                this.clearToken();
                error.message = 'Session expired - please login again';
                break;
            case 403:
                error.message = 'You do not have permission to perform this action';
                break;
            case 404:
                error.message = 'Resource not found';
                break;
            case 429:
                error.message = 'Too many requests - please wait a moment';
                break;
            case 500:
                error.message = 'Server error - please try again later';
                break;
        }

        return error;
    }

    /**
     * GET request
     * @param {string} endpoint - API endpoint
     * @param {Object} params - Query parameters
     * @returns {Promise} - Response data
     */
    async get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    }

    /**
     * POST request
     * @param {string} endpoint - API endpoint
     * @param {Object} data - Request body
     * @returns {Promise} - Response data
     */
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    /**
     * PUT request
     * @param {string} endpoint - API endpoint
     * @param {Object} data - Request body
     * @returns {Promise} - Response data
     */
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    /**
     * PATCH request
     * @param {string} endpoint - API endpoint
     * @param {Object} data - Request body
     * @returns {Promise} - Response data
     */
    async patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }

    /**
     * DELETE request
     * @param {string} endpoint - API endpoint
     * @returns {Promise} - Response data
     */
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

// Create singleton instance
const api = new APIService();

/**
 * Property API Methods
 * All property-related API calls
 */
const PropertyAPI = {
    /**
     * Get all properties with optional filters
     * @param {Object} filters - Filter parameters
     * @returns {Promise} - Array of properties
     */
    async getAll(filters = {}) {
        // When backend is ready, use: return api.get(ENDPOINTS.properties, filters);
        
        // Mock implementation using local data
        return new Promise((resolve) => {
            setTimeout(() => {
                let results = [...propertiesData];
                
                // Apply filters
                if (filters.type && filters.type !== 'all') {
                    results = results.filter(p => p.type === filters.type);
                }
                if (filters.minPrice) {
                    results = results.filter(p => p.price >= filters.minPrice);
                }
                if (filters.maxPrice) {
                    results = results.filter(p => p.price <= filters.maxPrice);
                }
                if (filters.location) {
                    results = results.filter(p => 
                        p.location.toLowerCase().includes(filters.location.toLowerCase())
                    );
                }
                if (filters.beds) {
                    results = results.filter(p => p.beds >= parseInt(filters.beds));
                }
                
                resolve({ success: true, data: results, total: results.length });
            }, 300); // Simulate network delay
        });
    },

    /**
     * Get property by ID
     * @param {number} id - Property ID
     * @returns {Promise} - Property object
     */
    async getById(id) {
        // When backend is ready: return api.get(ENDPOINTS.propertyById.replace(':id', id));
        
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const property = propertiesData.find(p => p.id === parseInt(id));
                if (property) {
                    resolve({ success: true, data: property });
                } else {
                    reject({ success: false, message: 'Property not found' });
                }
            }, 200);
        });
    },

    /**
     * Search properties
     * @param {string} query - Search query
     * @returns {Promise} - Array of matching properties
     */
    async search(query) {
        // When backend is ready: return api.get(ENDPOINTS.search, { q: query });
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const results = propertiesData.filter(p =>
                    p.title.toLowerCase().includes(query.toLowerCase()) ||
                    p.location.toLowerCase().includes(query.toLowerCase()) ||
                    p.description.toLowerCase().includes(query.toLowerCase())
                );
                resolve({ success: true, data: results, total: results.length });
            }, 300);
        });
    },

    /**
     * Get featured properties
     * @returns {Promise} - Array of featured properties
     */
    async getFeatured() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const featured = propertiesData.filter(p => p.badge === 'Featured' || p.badge === 'Premium');
                resolve({ success: true, data: featured });
            }, 200);
        });
    },

    /**
     * Get recently added properties
     * @param {number} limit - Number of properties to return
     * @returns {Promise} - Array of recent properties
     */
    async getRecent(limit = 6) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const recent = propertiesData.slice(0, limit);
                resolve({ success: true, data: recent });
            }, 200);
        });
    }
};

/**
 * User API Methods
 * All user-related API calls
 */
const UserAPI = {
    /**
     * Get user profile
     * @returns {Promise} - User profile data
     */
    async getProfile() {
        // When backend is ready: return api.get(ENDPOINTS.user.profile);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const profile = JSON.parse(localStorage.getItem('userProfile')) || {
                    name: 'Guest User',
                    email: 'guest@example.com',
                    phone: '',
                    address: ''
                };
                resolve({ success: true, data: profile });
            }, 200);
        });
    },

    /**
     * Update user profile
     * @param {Object} data - Profile data
     * @returns {Promise} - Updated profile
     */
    async updateProfile(data) {
        // When backend is ready: return api.put(ENDPOINTS.user.profile, data);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                localStorage.setItem('userProfile', JSON.stringify(data));
                resolve({ success: true, data: data, message: 'Profile updated successfully' });
            }, 300);
        });
    },

    /**
     * Get user favorites
     * @returns {Promise} - Array of favorite property IDs
     */
    async getFavorites() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
                const favoriteProperties = propertiesData.filter(p => favorites.includes(p.id));
                resolve({ success: true, data: favoriteProperties });
            }, 200);
        });
    },

    /**
     * Add to favorites
     * @param {number} propertyId - Property ID
     * @returns {Promise} - Success status
     */
    async addFavorite(propertyId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
                if (!favorites.includes(propertyId)) {
                    favorites.push(propertyId);
                    localStorage.setItem('favorites', JSON.stringify(favorites));
                }
                resolve({ success: true, message: 'Added to favorites' });
            }, 100);
        });
    },

    /**
     * Remove from favorites
     * @param {number} propertyId - Property ID
     * @returns {Promise} - Success status
     */
    async removeFavorite(propertyId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
                favorites = favorites.filter(id => id !== propertyId);
                localStorage.setItem('favorites', JSON.stringify(favorites));
                resolve({ success: true, message: 'Removed from favorites' });
            }, 100);
        });
    }
};

/**
 * Viewing API Methods
 * Schedule and manage property viewings
 */
const ViewingAPI = {
    /**
     * Schedule a viewing
     * @param {Object} data - Viewing details
     * @returns {Promise} - Viewing confirmation
     */
    async schedule(data) {
        // When backend is ready: return api.post(ENDPOINTS.viewings, data);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const viewings = JSON.parse(localStorage.getItem('viewings')) || [];
                const newViewing = {
                    id: Date.now(),
                    ...data,
                    status: 'pending',
                    createdAt: new Date().toISOString()
                };
                viewings.push(newViewing);
                localStorage.setItem('viewings', JSON.stringify(viewings));
                resolve({ success: true, data: newViewing, message: 'Viewing scheduled successfully' });
            }, 300);
        });
    },

    /**
     * Get user's scheduled viewings
     * @returns {Promise} - Array of viewings
     */
    async getAll() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const viewings = JSON.parse(localStorage.getItem('viewings')) || [];
                resolve({ success: true, data: viewings });
            }, 200);
        });
    },

    /**
     * Cancel a viewing
     * @param {number} viewingId - Viewing ID
     * @returns {Promise} - Success status
     */
    async cancel(viewingId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                let viewings = JSON.parse(localStorage.getItem('viewings')) || [];
                viewings = viewings.map(v => 
                    v.id === viewingId ? { ...v, status: 'cancelled' } : v
                );
                localStorage.setItem('viewings', JSON.stringify(viewings));
                resolve({ success: true, message: 'Viewing cancelled' });
            }, 200);
        });
    }
};

/**
 * Contact API Methods
 * Handle contact form submissions
 */
const ContactAPI = {
    /**
     * Send contact message
     * @param {Object} data - Contact form data
     * @returns {Promise} - Success status
     */
    async send(data) {
        // When backend is ready: return api.post(ENDPOINTS.contact, data);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Contact form submitted:', data);
                resolve({ 
                    success: true, 
                    message: 'Thank you for your message! We will get back to you soon.' 
                });
            }, 500);
        });
    },

    /**
     * Request property inquiry
     * @param {number} propertyId - Property ID
     * @param {Object} data - Inquiry data
     * @returns {Promise} - Success status
     */
    async inquire(propertyId, data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log(`Inquiry for property ${propertyId}:`, data);
                resolve({ 
                    success: true, 
                    message: 'Your inquiry has been sent to the property owner.' 
                });
            }, 500);
        });
    }
};

/**
 * Auth API Methods
 * Authentication and authorization
 */
const AuthAPI = {
    /**
     * User login
     * @param {Object} credentials - Login credentials
     * @returns {Promise} - Auth token and user data
     */
    async login(credentials) {
        // When backend is ready: return api.post(ENDPOINTS.auth.login, credentials);
        
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Mock authentication
                if (credentials.email && credentials.password) {
                    const token = 'mock_jwt_token_' + Date.now();
                    api.setToken(token);
                    resolve({ 
                        success: true, 
                        token: token,
                        user: { email: credentials.email, name: 'Demo User' }
                    });
                } else {
                    reject({ success: false, message: 'Invalid credentials' });
                }
            }, 500);
        });
    },

    /**
     * User logout
     * @returns {Promise} - Success status
     */
    async logout() {
        return new Promise((resolve) => {
            setTimeout(() => {
                api.clearToken();
                resolve({ success: true, message: 'Logged out successfully' });
            }, 200);
        });
    },

    /**
     * Check if user is authenticated
     * @returns {boolean} - Auth status
     */
    isAuthenticated() {
        return !!api.token;
    }
};

// Export for module usage (when using ES6 modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        api, 
        PropertyAPI, 
        UserAPI, 
        ViewingAPI, 
        ContactAPI, 
        AuthAPI,
        API_CONFIG,
        ENDPOINTS
    };
}

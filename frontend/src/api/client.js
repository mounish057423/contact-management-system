import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 Response received:`, response.data);
    return response;
  },
  (error) => {
    const errorMsg = error.response?.data?.message || error.message || 'Unknown error';
    console.error('❌ API Error:', errorMsg);
    return Promise.reject(error);
  }
);

// Contact API methods
export const contactAPI = {
  // Get all contacts with pagination and search
  getContacts: (page = 1, limit = 10, search = '') => {
    const params = { page, limit };
    if (search) params.search = search;
    return apiClient.get('/contacts', { params });
  },

  // Get single contact
  getContactById: (id) => {
    return apiClient.get(`/contacts/${id}`);
  },

  // Create new contact
  createContact: (contactData) => {
    return apiClient.post('/contacts', contactData);
  },

  // Update contact
  updateContact: (id, contactData) => {
    return apiClient.put(`/contacts/${id}`, contactData);
  },

  // Delete contact
  deleteContact: (id) => {
    return apiClient.delete(`/contacts/${id}`);
  },

  // Health check
  healthCheck: () => {
    return apiClient.get('/health');
  }
};

export default apiClient;

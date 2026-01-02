import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Auth API
export const authAPI = {
    getStatus: () => api.get('/auth/status'),
    login: (username, password) => api.post('/admin/login', { username, password }),
    logout: () => api.post('/admin/logout')
};

// Public API
export const publicAPI = {
    getHomeData: () => api.get('/home'),
    getDisease: (id) => api.get(`/disease/${id}`),
    searchSymptoms: (userSymptoms) => api.post('/symptoms/check', { userSymptoms }),
    getResources: (city) => api.get('/resources', { params: { city } }),
    reportDisease: (data) => api.post('/report-disease', data),
    getPrevention: () => api.get('/prevention'),
    getCommunity: () => api.get('/community'),
    addStory: (data) => api.post('/community/add', data)
};

// Admin API
export const adminAPI = {
    getPendingSubmissions: () => api.get('/admin/approve-submissions'),
    getPublishedDiseases: () => api.get('/admin/manage-list'),
    addDisease: (data) => api.post('/admin/add-disease', data),
    publishDisease: (id) => api.post(`/admin/publish/${id}`),
    deleteDisease: (id) => api.delete(`/admin/delete/${id}`),
    getDiseaseForEdit: (id) => api.get(`/admin/edit-disease/${id}`),
    updateDisease: (id, data) => api.put(`/admin/update-disease/${id}`, data),
    getResources: () => api.get('/admin/resources'),
    addResource: (data) => api.post('/admin/add-resource', data),
    getPrevention: () => api.get('/admin/manage-prevention'),
    addPrevention: (data) => api.post('/admin/add-prevention', data),
    getPreventionForEdit: (id) => api.get(`/admin/edit-prevention/${id}`),
    updatePrevention: (id, data) => api.put(`/admin/update-prevention/${id}`, data),
    deletePrevention: (id) => api.delete(`/admin/delete-prevention/${id}`),
    getAlerts: () => api.get('/admin/manage-alerts'),
    addAlert: (data) => api.post('/admin/add-alert', data),
    deleteAlert: (id) => api.delete(`/admin/delete-alert/${id}`),
    getFacts: () => api.get('/admin/manage-facts'),
    addFact: (data) => api.post('/admin/add-fact', data),
    deleteFact: (id) => api.delete(`/admin/delete-fact/${id}`),
    getHotlines: () => api.get('/admin/manage-hotlines'),
    addHotline: (data) => api.post('/admin/add-hotline', data),
    deleteHotline: (id) => api.delete(`/admin/delete-hotline/${id}`)
};

export default api;






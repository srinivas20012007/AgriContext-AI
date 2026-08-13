import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const farmService = {
  getFarms: async () => {
    const res = await api.get('/farms');
    return res.data;
  },
  getFarm: async (id) => {
    const res = await api.get(`/farms/${id}`);
    return res.data;
  },
  createFarm: async (farmData) => {
    const res = await api.post('/farms', farmData);
    return res.data;
  },
};

export const soilService = {
  saveSoilReport: async (soilData) => {
    const res = await api.post('/soil', soilData);
    return res.data;
  },
  extractOCR: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post(`${API_BASE_URL}/soil/extract`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};

export const weatherService = {
  getWeather: async (location) => {
    const res = await api.get(`/weather/${encodeURIComponent(location)}`);
    return res.data;
  },
  getCurrentWeather: async (lat, lon, location) => {
    const params = {};
    if (lat) params.latitude = lat;
    if (lon) params.longitude = lon;
    if (location) params.location = location;
    const res = await api.get('/weather/current', { params });
    return res.data;
  },
};


export const analysisService = {
  runAnalysis: async (payload) => {
    const res = await api.post('/analysis/run', payload);
    return res.data;
  },
};

export const simulationService = {
  runSimulation: async (payload) => {
    const res = await api.post('/simulation', payload);
    return res.data;
  },
};

export const historyService = {
  getHistory: async (farmId) => {
    const res = await api.get(`/history/${farmId}`);
    return res.data;
  },
};

export const assistantService = {
  ask: async (payload) => {
    const res = await api.post('/assistant/ask', payload);
    return res.data;
  },
};

export const metricsService = {
  getMetrics: async () => {
    const res = await api.get('/metrics');
    return res.data;
  },
};

export const reportService = {
  generatePDF: async (analysisId) => {
    const res = await api.post(`/reports/generate/${analysisId}`);
    return res.data;
  },
  getDownloadUrl: (filename) => `${API_BASE_URL}/reports/download/${filename}`,
  downloadPdf: async (farmId, lang = 'en') => {
    const res = await api.get(`/reports/download-pdf/${farmId}?lang=${lang}`, { responseType: 'blob' });
    return res.data;
  }
};
export const reportsService = reportService;


export const ndviService = {
  getNDVI: async (farmId) => {
    const res = await api.get(`/ndvi/${farmId}`);
    return res.data;
  },
};

export const economicsService = {
  calculate: async (payload) => {
    const res = await api.post('/economics/calculate', payload);
    return res.data;
  },
};

export const rotationService = {
  getRotation: async (farmId) => {
    const res = await api.get(`/rotation/${farmId}`);
    return res.data;
  },
};

export const marketService = {
  getPrices: async (crop) => {
    const res = await api.get('/market/prices', { params: { crop } });
    return res.data;
  },
};

export const feedbackService = {
  submitFarmerFeedback: async (payload) => {
    const res = await api.post('/feedback/farmer', payload);
    return res.data;
  },
  submitRecommendationFeedback: async (payload) => {
    const res = await api.post('/feedback/recommendation', payload);
    return res.data;
  },
};

export const observationService = {
  getObservations: async (farmId) => {
    const res = await api.get(`/observations/${farmId}`);
    return res.data;
  },
  createObservation: async (payload) => {
    const res = await api.post('/observations', payload);
    return res.data;
  },
};

export const auditService = {
  getLogs: async (role) => {
    const res = await api.get('/audit/logs', { params: { role } });
    return res.data;
  },
};

export const fieldSatelliteService = {
  saveBoundary: async (payload) => {
    const res = await api.post('/satellite/field/boundary', payload);
    return res.data;
  },
  analyzeField: async (payload) => {
    const res = await api.post('/satellite/field/analyze', payload);
    return res.data;
  },
  analyzeFieldAOI: async (payload) => {
    const res = await api.post('/field/analyze', payload);
    return res.data;
  },
  getHistory: async (farmId) => {
    const res = await api.get(`/satellite/field/history/${farmId}`);
    return res.data;
  },
  generateFieldReport: async (payload) => {
    const res = await api.post('/field/report', payload);
    return res.data;
  },
  getFieldReports: async (farmId) => {
    const res = await api.get(`/field/reports/${farmId}`);
    return res.data;
  },
};


export const locationService = {
  searchLocations: async (query) => {
    const res = await api.get('/locations/search', { params: { q: query } });
    return res.data;
  },
  getDistricts: async () => {
    const res = await api.get('/locations/districts');
    return res.data;
  },
  getTaluks: async (district) => {
    const res = await api.get('/locations/taluks', { params: { district } });
    return res.data;
  }
};

export const cropService = {
  getCrops: async () => {
    const res = await api.get('/crops');
    return res.data;
  },
  searchCrops: async (query) => {
    const res = await api.get('/crops/search', { params: { q: query } });
    return res.data;
  },
  recommendCrops: async (district, soilPh, temp) => {
    const res = await api.get('/crops/recommend', { params: { district, soil_ph: soilPh, temp } });
    return res.data;
  }
};

export const districtService = {
  getDistricts: async () => {
    const res = await api.get('/districts');
    return res.data;
  },
};

export default api;





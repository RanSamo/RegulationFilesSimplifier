import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const getBusinessTypes = async () => {
  const response = await axios.get(`${API_BASE_URL}/business-types`);
  return response.data;
};

export const getQuestionsByType = async (type) => {
  const response = await axios.get(`${API_BASE_URL}/questions/${type}`);
  return response.data;
};

export const generateReport = async (formData) => {
  const response = await axios.post(`${API_BASE_URL}/generate-report`, formData);
  return response.data;
};

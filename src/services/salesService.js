import api from '../api/axios';

export const getSalesData = async (params = {}) => {
  try {
    // Filter out undefined/null values
    const filteredParams = Object.keys(params).reduce((acc, key) => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        acc[key] = params[key];
      }
      return acc;
    }, {});

    const response = await api.get('/sales', { params: filteredParams });
    return response.data;
  } catch (error) {
    console.error('Error fetching sales data:', error);
    throw error;
  }
};
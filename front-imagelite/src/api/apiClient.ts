import axios from 'axios';

/**
 * Cliente HTTP configurado para comunicação com o backend Spring Boot.
 * Base URL pointing to the Spring Boot server.
 */
export const apiClient = axios.create({
  baseURL: 'http://localhost:8080/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para tratamento de erros globais
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
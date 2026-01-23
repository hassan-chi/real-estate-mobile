import axios from 'axios';
import { BASE_URL } from '@/lib/core/config/constants';

const axiosInstance = axios.create();
axiosInstance.defaults.baseURL = BASE_URL;
axiosInstance.defaults.headers.common['Content-Type'] = 'application/json';
axiosInstance.defaults.headers.common['Accept'] = 'application/json';
axiosInstance.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
axiosInstance.interceptors.request.use(
  async (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
axiosInstance.interceptors.response.use(
  async (response) => {
    // Axios already parses JSON responses, no need to parse again
    return response;
  },
  async (error) => {
    // Axios already parses JSON error responses, no need to parse again

    if (error.response && error.response.status === 403) {
      return Promise.reject({
        data: {
          status: error?.response?.data?.title || 'fail',
          message:
            error?.response?.data?.message || 'You do not have permission to perform this action.',
        },
        status: 403,
        statusText: 'Forbidden',
        headers: error.response.headers,
        config: error.config,
      });
    }

    if (error.response && error.response.status === 406) {
      return Promise.reject({
        data: {
          status: error?.response?.data?.title || 'fail',
          message: error?.response?.data?.message || 'Something went wrong. Please try again.',
        },
        status: 406,
        statusText: 'Not Acceptable',
        headers: error.response.headers,
        config: error.config,
      });
    }

    if (error.response && error.response.status === 404) {
      return Promise.reject({
        data: {
          status: error?.response?.data?.title || 'fail',
          message: error?.response?.data?.message || 'No resource found.',
        },
        status: 404,
        statusText: 'Not Found',
        headers: error.response.headers,
        config: error.config,
      });
    }

    return Promise.reject({
      data: {
        status: error.response?.data?.title || 'fail',
        message: error.response?.data?.message || 'Something went wrong. Please try again later.',
      },
    });
  }
);

export default axiosInstance;

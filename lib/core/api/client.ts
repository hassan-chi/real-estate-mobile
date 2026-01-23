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
  },
);
axiosInstance.interceptors.response.use(
  async (response) => {
    // Axios already parses JSON responses, no need to parse again
    return response;
  },
  async (error) => {
    // Axios already parses JSON error responses, no need to parse again
    if (error.response && error.response.status === 401) {
      return Promise.reject({
        data: {
          status: error?.response?.data?.status || 'fail',
          message:
            error?.response?.data?.message ||
            'جلستك قد انتهت. يرجى تسجيل الدخول مرة أخرى',
        },
        status: 401,
        statusText: 'Unauthorized',
        headers: error.response.headers,
        config: error.config,
      });
    }

    if (error.response && error.response.status === 403) {
      return Promise.reject({
        data: {
          status: error?.response?.data?.status || 'fail',
          message:
            error?.response?.data?.message ||
            'ليس لديك صلاحية للوصول إلى هذا المحتوى',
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
          status: error?.response?.data?.status || 'fail',
          message:
            error?.response?.data?.message || 'حدث خطأ. يرجى المحاولة مرة أخرى',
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
          status: error?.response?.data?.status || 'fail',
          message: error?.response?.data?.message || 'لم يتم العثور على نتائج',
        },
        status: 404,
        statusText: 'Not Found',
        headers: error.response.headers,
        config: error.config,
      });
    }

    return Promise.reject({
      data: {
        status: error.response?.data?.status || 'fail',
        message:
          error.response?.data?.message ||
          'حدث خطأ. يرجى المحاولة مرة أخرى لاحقًا',
      },
    });
  },
);

export default axiosInstance;

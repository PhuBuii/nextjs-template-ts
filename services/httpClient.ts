import axios, { AxiosError } from 'axios';

const httpClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

let isRefreshing = false;
let pendingRequests: (() => void)[] = [];

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalConfig: any = error.config;

    if (error.response?.status === 401 && !originalConfig._retry) {
      if (isRefreshing) {
        await new Promise<void>((resolve) => pendingRequests.push(resolve));
        return httpClient(originalConfig);
      }

      originalConfig._retry = true;
      isRefreshing = true;

      try {
        await axios.post('/api/auth/refresh', {}, { withCredentials: true });
        pendingRequests.forEach((cb) => cb());
        pendingRequests = [];
        return httpClient(originalConfig);
      } catch (err) {
        pendingRequests = [];
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default httpClient;

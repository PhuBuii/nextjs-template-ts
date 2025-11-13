import httpClient from './httpClient';

export const authService = {
  me() {
    return httpClient.get('/auth/me');
  },
};

import { api } from './api';

export const authService = {
  async login({ email, senha }) {
    const { data } = await api.post('/api/auth/login', { email, senha });
    return data;
  },

  async register({ nome, email, senha }) {
    const { data } = await api.post('/api/auth/register', { nome, email, senha });
    return data;
  },
};

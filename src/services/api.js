import axios from 'axios';

export const TOKEN_KEY = '@LectureSync:token';
export const USER_KEY = '@LectureSync:user';
export const UNAUTHORIZED_EVENT = 'auth:unauthorized';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;

    if (data && typeof data === 'object' && 'title' in data) {
      error.problemDetail = {
        type: data.type ?? null,
        title: data.title,
        status: data.status ?? error.response?.status ?? null,
        detail: data.detail ?? null,
        instance: data.instance ?? null,
        timestamp: data.timestamp ?? null,
        fields: data.fields ?? null,
      };
      error.message = data.detail || data.title;
    } else if (error.response?.status === 401) {
      error.message = 'Sessão expirada. Faça login novamente.';
    } else if (error.code === 'ECONNABORTED') {
      error.message =
        'A geração do guia excedeu o tempo limite. Tente novamente em instantes.';
    } else if (!error.response) {
      error.message =
        'Não foi possível conectar ao servidor. Verifique sua conexão.';
    }

    if (error.response?.status === 401) {
      clearSession();
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }

    return Promise.reject(error);
  },
);

import { api } from './api';

export const guiaService = {
  async listar({ page = 0, size = 10, disciplina } = {}) {
    const params = { page, size };
    if (disciplina) {
      params.disciplina = disciplina;
    }
    const { data } = await api.get('/api/guias', { params });
    return data;
  },

  async buscarPorId(id) {
    const { data } = await api.get(`/api/guias/${id}`);
    return data;
  },
};

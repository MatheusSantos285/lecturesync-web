import { api } from './api';

export const transcricaoService = {
  async criar({
    tituloAula,
    disciplina,
    idioma = 'pt-BR',
    conteudoBruto,
    configuracaoIa = {
      gerarFlashcards: true,
      quantidadeQuestoesQuiz: 5,
      nivelDetalhamentoResumo: 'APROFUNDADO',
    },
  }) {
    const { data } = await api.post('/api/transcricoes', {
      tituloAula,
      disciplina,
      idioma,
      conteudoBruto,
      configuracaoIa,
    });
    return data;
  },

  async buscarPorId(id) {
    const { data } = await api.get(`/api/transcricoes/${id}`);
    return data;
  },
};

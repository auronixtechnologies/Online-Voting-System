import api from './api';

export const pollService = {
  getAllPolls: async () => {
    const response = await api.get('/api/polls');
    return response.data;
  },

  getPoll: async (pollId) => {
    const response = await api.get(`/api/polls/${pollId}`);
    return response.data;
  },

  createPoll: async (pollData) => {
    const response = await api.post('/api/polls', pollData);
    return response.data;
  },

  updatePoll: async (pollId, pollData) => {
    const response = await api.put(`/api/polls/${pollId}`, pollData);
    return response.data;
  },

  deletePoll: async (pollId) => {
    const response = await api.delete(`/api/polls/${pollId}`);
    return response.data;
  },

  castVote: async (pollId, voteData) => {
    const response = await api.post(`/api/polls/${pollId}/vote`, voteData);
    return response.data;
  },

  getResults: async (pollId) => {
    const response = await api.get(`/api/polls/${pollId}/results`);
    return response.data;
  },

  publishResults: async (pollId) => {
    const response = await api.post(`/api/polls/${pollId}/publish`);
    return response.data;
  }
};

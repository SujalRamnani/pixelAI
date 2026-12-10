import api from './api';

export async function getCreditBalance() {
  const res = await api.get('/credits/balance');
  return res.data;
}

export async function getCreditHistory(page = 1, limit = 10) {
  const res = await api.get('/credits/history', { params: { page, limit } });
  return res.data;
}

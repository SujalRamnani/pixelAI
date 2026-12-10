import api from './api';

export async function createRazorpayOrder(planId) {
  const res = await api.post('/payments/create-order', { planId });
  return res.data;
}

export async function verifyRazorpayPayment(payload) {
  const res = await api.post('/payments/verify', payload);
  return res.data;
}

export async function getPaymentHistory() {
  const res = await api.get('/payments/history');
  return res.data;
}

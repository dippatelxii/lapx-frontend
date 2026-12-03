import client from './client';

export const getSearchHistory = (limit = 20) => client.get('/history', { params: { limit } }).then((r) => r.data);
export const clearSearchHistory = () => client.delete('/history');
export const getRecentlyViewed = (limit = 10) =>
  client.get('/recently-viewed', { params: { limit } }).then((r) => r.data);

import client from './client';

/** filters: { minPrice, maxPrice, minRam, minStorage, storageType, cpu[], minScreen, brand[], site[], condition, sort, page, size } */
export const getLaptops = (filters) =>
  client.get('/laptops', { params: filters, paramsSerializer: { indexes: null } }).then((r) => r.data);

/** -> { laptop, offers: [{ sourceSite, priceCad, productUrl, lowest }] } */
export const getLaptop = (id) => client.get(`/laptops/${id}`).then((r) => r.data);

export const getSimilarLaptops = (id, limit = 5) =>
  client.get(`/laptops/${id}/similar`, { params: { limit } }).then((r) => r.data);

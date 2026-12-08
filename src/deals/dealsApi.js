import client from '../api/client';

/** Exact phrase search (KMP on the backend). */
export const searchExactPhrase = (text, limit = 10) =>
  client.get('/search/phrase', { params: { text, limit } }).then((r) => r.data);

/** Same laptop on other stores (LCS title matching on the backend). */
export const getOtherStores = (id) =>
  client.get(`/laptops/${id}/matches`).then((r) => r.data);

/** Best deals (Top-K with a binary heap on the backend). by = 'value' | 'cheapest' */
export const getBestDeals = ({ by, k, minRam, maxPrice, brand }) =>
  client.get('/laptops/deals', {
    params: {
      by,
      k,
      minRam: minRam || undefined,
      maxPrice: maxPrice || undefined,
      brand: brand || undefined,
    },
  }).then((r) => r.data);

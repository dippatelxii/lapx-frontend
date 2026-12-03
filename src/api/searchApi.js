import client from './client';

export const search = (q, page = 0, size = 10, sort = 'RELEVANCE') =>
  client.get('/search', { params: { q, page, size, sort } }).then((r) => r.data);

export const autocomplete = (prefix, limit = 8) =>
  client.get('/search/autocomplete', { params: { prefix, limit } }).then((r) => r.data);

export const spellcheck = (word) => client.get('/search/spellcheck', { params: { word } }).then((r) => r.data);

/** -> { word, url, count, source: 'live page' | 'stored listing', totalWords } */
export const wordFrequency = (word, url) =>
  client.get('/search/frequency', { params: { word, url } }).then((r) => r.data);

export const popularSearches = (limit = 10) =>
  client.get('/search/popular', { params: { limit } }).then((r) => r.data);

/** How many times one word has been searched -> { term, count, lastSearched } */
export const searchCount = (term) => client.get('/search/count', { params: { term } }).then((r) => r.data);

export const findPatterns = (text) =>
  client.post('/search/patterns', text, { headers: { 'Content-Type': 'text/plain' } }).then((r) => r.data);

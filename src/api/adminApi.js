import client from './client';

export const getCrawlSites = () => client.get('/admin/crawl/sites').then((r) => r.data);

/** Runs synchronously on the server; can take minutes for large maxPages. */
export const runCrawl = (site, maxPages) =>
  client.post('/admin/crawl', null, { params: { site: site || undefined, maxPages }, timeout: 0 }).then((r) => r.data);

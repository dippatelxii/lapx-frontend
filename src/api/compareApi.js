import client from './client';

export const compareLaptops = (ids) => client.get('/compare', { params: { ids: ids.join(',') } }).then((r) => r.data);

/** Downloads the comparison as CSV or PDF. */
export async function exportComparison(ids, format = 'csv') {
  const res = await client.get('/compare/export', {
    params: { ids: ids.join(','), format },
    responseType: 'blob',
  });
  const url = URL.createObjectURL(res.data);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lapx-comparison.${format}`;
  a.click();
  URL.revokeObjectURL(url);
}

const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

export const formatPrice = (v) => (v == null ? '—' : cad.format(v));
export const formatStorage = (gb) => (gb == null ? '—' : gb >= 1024 ? `${gb / 1024} TB` : `${gb} GB`);

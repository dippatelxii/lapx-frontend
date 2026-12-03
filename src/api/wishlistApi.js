import client from './client';

export const getWishlist = () => client.get('/wishlist').then((r) => r.data);
export const getWishlistIds = () => client.get('/wishlist/ids').then((r) => r.data);
export const addToWishlist = (laptopId) => client.post(`/wishlist/${laptopId}`);
export const removeFromWishlist = (laptopId) => client.delete(`/wishlist/${laptopId}`);

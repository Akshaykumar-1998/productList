import { Product } from '../types';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const res = await fetch(PRODUCTS_URL);
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }
    const data: Product[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
};

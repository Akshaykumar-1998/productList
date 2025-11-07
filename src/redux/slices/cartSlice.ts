import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Product } from '../../types';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity?: number }>) => {
      const { product, quantity = 1 } = action.payload;
      const existingItem = state.items.find(i => String(i.id) === String(product.id));

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity,
        });
      }
    },

    removeFromCart: (state, action: PayloadAction<number | string>) => {
      state.items = state.items.filter(i => String(i.id) !== String(action.payload));
    },

    increaseQty: (state, action: PayloadAction<number | string>) => {
      const item = state.items.find(i => String(i.id) === String(action.payload));
      if (item) item.quantity += 1;
    },

    decreaseQty: (state, action: PayloadAction<number | string>) => {
      const item = state.items.find(i => String(i.id) === String(action.payload));
      if (item) {
        if (item.quantity > 1) item.quantity -= 1;
        else state.items = state.items.filter(i => String(i.id) !== String(action.payload));
      }
    },

    clearCart: state => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;

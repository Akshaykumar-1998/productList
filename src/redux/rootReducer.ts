import { combineReducers } from 'redux';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
});

export type RootReducer = typeof rootReducer;
export default rootReducer;

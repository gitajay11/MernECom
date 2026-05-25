import { createSlice } from '@reduxjs/toolkit';

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cartItems') || '[]');
  } catch (_) {
    return [];
  }
};
const loadShipping = () => {
  try {
    return JSON.parse(localStorage.getItem('shippingAddress') || '{}');
  } catch (_) {
    return {};
  }
};
const loadPayment = () =>
  localStorage.getItem('paymentMethod') || 'MockPay';

const persist = (state) => {
  localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
  localStorage.setItem(
    'shippingAddress',
    JSON.stringify(state.shippingAddress)
  );
  localStorage.setItem('paymentMethod', state.paymentMethod);
};

const initialState = {
  cartItems: loadCart(),
  shippingAddress: loadShipping(),
  paymentMethod: loadPayment(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cartItems.find((x) => x.product === item.product);
      if (existing) {
        existing.qty = item.qty;
      } else {
        state.cartItems.push(item);
      }
      persist(state);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (x) => x.product !== action.payload
      );
      persist(state);
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      persist(state);
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      persist(state);
    },
    clearCart: (state) => {
      state.cartItems = [];
      persist(state);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  saveShippingAddress,
  savePaymentMethod,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;

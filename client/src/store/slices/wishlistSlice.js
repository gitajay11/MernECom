import { createSlice } from '@reduxjs/toolkit';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem('wishlist') || '[]');
  } catch (_) {
    return [];
  }
};

const initialState = { items: load() };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.items = action.payload;
      localStorage.setItem('wishlist', JSON.stringify(state.items));
    },
    toggleItem: (state, action) => {
      const id = action.payload._id;
      const idx = state.items.findIndex((p) => p._id === id);
      if (idx >= 0) state.items.splice(idx, 1);
      else state.items.push(action.payload);
      localStorage.setItem('wishlist', JSON.stringify(state.items));
    },
    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem('wishlist');
    },
  },
});

export const { setWishlist, toggleItem, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

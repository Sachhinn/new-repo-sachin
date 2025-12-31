import { createSlice } from "@reduxjs/toolkit";
const localCart = JSON.parse(localStorage.getItem("CART")) || [];
const initialState = {
  cartItems: localCart.cartItems || [],
  totalAmount: localCart.totalAmount || 0,
  totalQuantity: localCart.totalQuantity || 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      let newItem = { ...action.payload };
      const existingItem = state.cartItems.find(
        (item) => item._id === newItem._id
      );
      if (existingItem) {
        existingItem.quantity += newItem.quantity;
      } else {
        state.cartItems.push(newItem);
      }
      state.totalQuantity += newItem.quantity;
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );
      localStorage.setItem("CART", JSON.stringify(state));
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.cartItems.find((item) => item._id === id);
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount =
          Number(existingItem.price) * Number(existingItem.quantity);
        state.cartItems = state.cartItems.filter((item) => item._id !== id);
      }
      localStorage.setItem("CART", JSON.stringify(state));
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const existingItem = state.cartItems.find((item) => item._id === id);
      if (existingItem && quantity > 0) {
        const diff = quantity - existingItem.quantity;
        state.totalQuantity += diff;
        state.totalAmount += existingItem.price * diff;
        existingItem.quantity = quantity;
      }
      localStorage.setItem("CART", JSON.stringify(state));
    },
  },
});
export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

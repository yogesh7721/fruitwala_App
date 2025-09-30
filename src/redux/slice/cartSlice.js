import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cartSlice",
    initialState: {
        items: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const exist = state.items.find(item => item._id === product._id);

            if (exist) {
                exist.quantity = product.quantity;
            } else {
                state.items.push({ ...product, quantity: product.quantity || 1 });
            }
        },
        removeFromCart: (state, action) => {
            const id = action.payload;
            state.items = state.items.filter(item => item._id !== id);
        },
        clearCart: state => {
            state.items = [];
        },
        incrementQty: (state, action) => {
            const item = state.items.find(i => i._id === action.payload);
            if (item) item.quantity += 1;
        },
        decrementQty: (state, action) => {
            const item = state.items.find(i => i._id === action.payload);
            if (item && item.quantity > 1) item.quantity -= 1;
        },
    },
});

export const { addToCart, removeFromCart, clearCart, incrementQty, decrementQty } = cartSlice.actions;
export default cartSlice.reducer;

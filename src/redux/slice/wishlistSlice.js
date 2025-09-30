import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        items: [],
    },
    reducers: {
        toggleWishlist: (state, action) => {
            const product = action.payload;
            const id = product._id ?? product.id;
            const exist = state.items.find(item => (item._id ?? item.id) === id);

            if (exist) {
                state.items = state.items.filter(item => (item._id ?? item.id) !== id);
            } else {
                state.items.push(product);
            }
        },
        clearWishlist: (state) => {
            state.items = [];
        },
    },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

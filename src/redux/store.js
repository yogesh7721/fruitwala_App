import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./apis/authApi";
import { addressApi } from "./apis/addressApi";
import authSlice from "../redux/slice/authSlice"
import cartSlice from "../redux/slice/cartSlice"
import wishlistSlice from "../redux/slice/wishlistSlice"
import { categoriesApi } from "./apis/categories.api";
import { productsApi } from "./apis/products.api";
import { orderApi } from "./apis/order.api";

export const store = configureStore({
    reducer: {
        [authApi.reducerPath]: authApi.reducer,
        [addressApi.reducerPath]: addressApi.reducer,
        [categoriesApi.reducerPath]: categoriesApi.reducer,
        [productsApi.reducerPath]: productsApi.reducer,
        [orderApi.reducerPath]: orderApi.reducer,
        auth: authSlice,
        cart: cartSlice,
        wishlist: wishlistSlice,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            authApi.middleware,
            addressApi.middleware,
            categoriesApi.middleware,
            productsApi.middleware,
            orderApi.middleware
        ),
});


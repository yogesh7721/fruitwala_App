import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
    reducerPath: "authApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "https://fruit-wala-backend.onrender.com/api/v1/auth", credentials: "include" }),
    baseQuery: fetchBaseQuery({ baseUrl: "https://intern-fruit-wala-backend-1.onrender.com/api/v1/auth", credentials: "include" }),
    tagTypes: ["auth"],
    endpoints: (builder) => ({
        getProfile: builder.query({
            query: userId => {
                return {
                    url: `/user/${userId}`,
                    method: "GET",
                }
            },
            providesTags: ["auth"]
        }),
        UserRegister: builder.mutation({
            query: (userData) => ({
                url: "/register",
                method: "POST",
                body: userData,
            }),
            invalidatesTags: ["auth"],
        }),
        UserLogin: builder.mutation({
            query: (userData) => ({
                url: "/login",
                method: "POST",
                body: userData,
            }),
            invalidatesTags: ["auth"],
        }),
        UserOpt: builder.mutation({
            query: (userData) => ({
                url: "/verify-otp",
                method: "POST",
                body: userData,
            }),
        }),
        UserLogout: builder.mutation({
            query: (userData) => ({
                url: "/user/logout",
                method: "POST",
                body: userData,
            }),
            invalidatesTags: ["auth"],
        }),
    }),
});

export const {
    useGetProfileQuery,
    useUserRegisterMutation,
    useUserLoginMutation,
    useUserOptMutation,
    useUserLogoutMutation,
} = authApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const orderApi = createApi({
    reducerPath: "orderApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "https://fruitwala-backend.onrender.com/api/v1/user/order", credentials: "include" }),
    baseQuery: fetchBaseQuery({ baseUrl: "https://intern-fruit-wala-backend-1.onrender.com/api/v1/user/order", credentials: "include" }),
    tagTypes: ["order"],
    endpoints: (builder) => {
        return {
            getAllOrders: builder.query({
                query: userId => {
                    return {
                        url: `/${userId}`,
                        method: "GET"
                    }
                },
                providesTags: ["order"]
            }),
            addOrder: builder.mutation({
                query: orderData => {
                    return {
                        url: "/create",
                        method: "POST",
                        body: orderData
                    }
                },
                invalidatesTags: ["order"]
            }),
            cancelOrder: builder.mutation({
                query: ({ orderId }) => ({
                    url: `/${orderId}`,
                    method: "DELETE",
                }),
                invalidatesTags: ["order"],
            }),

        }
    }
})

export const {
    useGetAllOrdersQuery,
    useAddOrderMutation,
    useCancelOrderMutation
} = orderApi

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const productsApi = createApi({
    reducerPath: "productsApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "https://fruit-wala-backend.onrender.com/api/v1/admin/products", credentials: "include" }),
    baseQuery: fetchBaseQuery({ baseUrl: "https://intern-fruit-wala-backend-1.onrender.com/api/v1/admin/products", credentials: "include" }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {
            getProducts: builder.query({
                query: () => {
                    return {
                        url: "/all",
                        method: "GET"
                    }
                },
                providesTags: ["product"]
            }),
            // addUser: builder.mutation({
            //     query: userData => {
            //         return {
            //             url: "/apiEndPoint",
            //             method: "POST",
            //             body: userData
            //         }
            //     },
            //     invalidatesTags: ["product"]
            // }),
        }
    }
})

export const { useGetProductsQuery } = productsApi

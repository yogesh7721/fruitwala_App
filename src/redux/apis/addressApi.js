import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const addressApi = createApi({
    reducerPath: "addressApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "https://fruit-wala-backend.onrender.com/api/v1/address", credentials: "include" }),
    baseQuery: fetchBaseQuery({ baseUrl: "https://intern-fruit-wala-backend-1.onrender.com/api/v1/address", credentials: "include" }),
    tagTypes: ["address"],
    endpoints: (builder) => {
        return {
            getAddress: builder.query({
                query: userId => {
                    return {
                        url: `/user/${userId}`,
                        method: "GET",
                    }
                },
                providesTags: ["address"]
            }),

            addAddress: builder.mutation({
                query: addressData => {
                    return {
                        url: "/add",
                        method: "POST",
                        body: addressData
                    }
                },
                invalidatesTags: ["address"]
            }),
            updateAddress: builder.mutation({
                query: (addressData) => {
                    return {
                        url: `/${addressData.id}`,
                        method: "PUT",
                        body: addressData,
                    };
                },
                invalidatesTags: ["address"],
            }),
            deleteAddress: builder.mutation({
                query: _id => {
                    return {
                        url: `/${_id}`,
                        method: "DELETE",
                    }
                },
                invalidatesTags: ["address"]
            }),
        }
    }
})

export const {
    useLazyGetAddressQuery,
    useAddAddressMutation,
    useUpdateAddressMutation,
    useDeleteAddressMutation
} = addressApi

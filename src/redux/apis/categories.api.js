import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const categoriesApi = createApi({
    reducerPath: "categoriesApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "https://fruit-wala-backend.onrender.com/api/v1/admin/categories", credentials: "include" }),
    baseQuery: fetchBaseQuery({ baseUrl: "https://intern-fruit-wala-backend-1.onrender.com/api/v1/admin/categories", credentials: "include" }),
    tagTypes: ["categories"],
    endpoints: (builder) => {
        return {
            getCategories: builder.query({
                query: () => {
                    return {
                        url: "/all",
                        method: "GET"
                    }
                },
                providesTags: ["categories"]
            }),
        }
    }
})

export const {
    useGetCategoriesQuery,
} = categoriesApi

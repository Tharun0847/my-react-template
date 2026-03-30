import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const productsApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://dummyjson.com/products' }),
    endpoints: (builder) => ({
        getProducts: builder.query({
        query: () => '/',
        })
    })
})

export const { useGetProductsQuery } = productsApi;
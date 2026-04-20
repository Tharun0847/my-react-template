import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ 
        baseUrl: 'http://localhost:8000/api/',
        prepareHeaders: (headers) => {
            // Get the token from localStorage for authorized requests
            const userData = JSON.parse(localStorage.getItem('user'));
            if (userData && userData.token) {
                headers.set('x-auth-token', userData.token);
            }
            return headers;
        },
    }),
    tagTypes: ['Products'],
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: () => 'products',
            providesTags: ['Products'],
        }),
        getProductsByVendorId: builder.query({
            query: (vendorId) => `products/vendorProducts/${vendorId}`,
            providesTags: ['Products'],
        }),
        addProduct: builder.mutation({
            query: (newProduct) => ({
                url: 'products',
                method: 'POST',
                body: newProduct,
            }),
            invalidatesTags: ['Products'], 
        }),
    }),
});

export const { 
    useGetProductsQuery, 
    useGetProductsByVendorIdQuery, 
    useAddProductMutation 
} = productsApi;

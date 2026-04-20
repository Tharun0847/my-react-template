import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const orderApi = createApi({
    reducerPath: 'orderApi',
    baseQuery: fetchBaseQuery({ 
        baseUrl: 'http://localhost:8000/api/',
        prepareHeaders: (headers) => {
            const userData = JSON.parse(localStorage.getItem('user'));
            if (userData && userData.token) {
                headers.set('x-auth-token', userData.token);
            }
            return headers;
        },
    }),
    tagTypes: ['Orders', 'Products'],
    endpoints: (builder) => ({
        createOrder: builder.mutation({
            query: (newOrder) => ({
                url: 'orders',
                method: 'POST',
                body: newOrder,
            }),
            invalidatesTags: ['Orders', 'Products'], // Also invalidate Products to refresh stock in UI
        }),
        getMyOrders: builder.query({
            query: () => 'orders/myorders',
            providesTags: ['Orders'],
        }),
    }),
});

export const { useCreateOrderMutation, useGetMyOrdersQuery } = orderApi;

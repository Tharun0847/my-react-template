import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using your local JSON server
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8000/api/auth/' }),
  endpoints: (builder) => ({
        Signup: builder.mutation({
            query: (user) => ({
                url: '/register',
                method: 'POST',
                body: user,
            }),
        }),
        Login: builder.mutation({
            query: (credentials) => ({
                url: '/login',
                method: 'POST',
                body: credentials,
            }),
        })
    })
})
// Export hooks for usage in functional components
export const { useSignupMutation, useLoginMutation } = authApi
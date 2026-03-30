import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using your local JSON server
export const todolistApi = createApi({
  reducerPath: 'todolistApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/todos' }),
  tagTypes: ['Todos'], // Define a tag for cache invalidation
  endpoints: (builder) => ({
    getTodos: builder.query({
      query: () => '/',
      providesTags: ['Todos'], // This query provides the 'Todos' tag
    }),
    addTodo: builder.mutation({
      query: (newTodo) => ({
        url: '/',
        method: 'POST',
        body: newTodo,
      }),
      invalidatesTags: ['Todos'], // This mutation invalidates the 'Todos' tag, triggering a re-fetch
    }),
    delTodo: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    })
  }),
})

// Export hooks for usage in functional components
export const { useGetTodosQuery, useAddTodoMutation, useDelTodoMutation } = todolistApi
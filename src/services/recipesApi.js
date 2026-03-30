import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const recipesApi = createApi({
    reducerPath: 'recipesApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://dummyjson.com/recipes' }),
    endpoints: (builder) => ({
        getRecipes: builder.query({
            query: () => '/',
        })
    }) 
})

export const { useGetRecipesQuery } = recipesApi;
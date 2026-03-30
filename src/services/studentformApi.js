import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const studentformApi = createApi({
    reducerPath: 'studentformApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/students' }),
    endpoints: (builder) => ({
        getStudents: builder.query({
            query: () => '/',
        }),
        addStudent: builder.mutation({
            query: (student) => ({
                url: '/',
                method: 'POST',
                body: student,
            }),
        }),
    })
})

export const { useGetStudentsQuery, useAddStudentMutation } = studentformApi;
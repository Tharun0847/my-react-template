import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    todos: ['pay bills','goto goa'],
};

export const todoSlice = createSlice({
    name: 'todoslice',
    initialState,
    reducers: {
        addTodo: (state,action)=>{
            state.todos.push(action.payload)
        },
        delTodo: (state,action)=>{
            state.todos.splice(action.payload,1)
        },
    },
})

export const {addTodo, delTodo} = todoSlice.actions;
const todoReducer = todoSlice.reducer;
export default todoReducer;
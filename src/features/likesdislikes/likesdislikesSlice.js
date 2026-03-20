import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    likes: 0,
    dislikes: 0,
};

export const likedislikeSlice = createSlice({
    name: "likedislikeslice",
    initialState,
    reducers: {
        like: (state)=>{
            state.likes++;
        },
        dislike: (state)=>{
            state.dislikes++;
        },
    },
})

export const {like,dislike} = likedislikeSlice.actions;
var likedislikeReducer = likedislikeSlice.reducer;
export default likedislikeReducer;
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    comments: [
        {id: 1, msg: 'nice', replies: []},
        {id: 2, msg: 'wow good', replies: []}
    ],
};

const findAndAddReply = (items, parentId, newReply) => {
    for (const item of items) {
        if (item.id === parentId) {
            item.replies.push(newReply);
            return true;
        }
        if (item.replies && item.replies.length > 0) {
            const found = findAndAddReply(item.replies, parentId, newReply);
            if (found) return true;
        }
    }
    return false;
};

export const commentSlice = createSlice({
    name: 'commentslice',
    initialState,
    reducers: {
        addcomment: (state, action) => {
            const newComment = {
                id: Date.now(),
                msg: action.payload,
                replies: []
            };
            state.comments.push(newComment);
        },
        addReply: (state, action) => {
            const { parentId, msg } = action.payload;
            const newReply = {
                id: Date.now(),
                msg: msg,
                replies: []
            };
            findAndAddReply(state.comments, parentId, newReply);
        }
    },
})

export const { addcomment, addReply } = commentSlice.actions;
const commentReducer = commentSlice.reducer;
export default commentReducer;
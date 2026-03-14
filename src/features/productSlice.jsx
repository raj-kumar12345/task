import { createSlice } from "@reduxjs/toolkit";


const productSlice = createSlice({
    name: "product",
    initialState: {
        posts: [],
        loading: true
    },
    reducers: {
        setPosts: (state,action) =>{
            state.posts = action.payload;
            state.loading = false
        },
        removePost: (state,action) =>{
            state.posts = state.posts.filter(p => p.id !== action.payload)
        }
    }
})


export const {setPosts,removePost} = productSlice.actions

export default productSlice.reducer
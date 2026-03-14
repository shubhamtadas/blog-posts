import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { postsApi } from './api';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  const response = await postsApi.getAll();
  return response.data;
});

export const addPost = createAsyncThunk('posts/addPost', async (post) => {
  const response = await postsApi.create(post);
  return response.data;
});

export const updatePost = createAsyncThunk('posts/updatePost', async ({ id, data }) => {
  const response = await postsApi.update(id, data);
  return response.data;
});

export const deletePost = createAsyncThunk('posts/deletePost', async (id) => {
  await postsApi.delete(id);
  return id;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    selectedPost: null,
  },
  reducers: {
    setSelectedPost(state, action) {
      state.selectedPost = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export const { setSelectedPost } = postsSlice.actions;
export default postsSlice.reducer;

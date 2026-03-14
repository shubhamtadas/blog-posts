import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../services/postsSlice';
import commentsReducer from '../services/commentsSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    comments: commentsReducer,
  },
});

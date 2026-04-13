import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './slices/userSlice.js';

const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});

export default store;

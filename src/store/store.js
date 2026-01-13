import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './slices/usersSlice';
import ordersReducer from './slices/ordersSlice';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    orders: ordersReducer,
  },
});
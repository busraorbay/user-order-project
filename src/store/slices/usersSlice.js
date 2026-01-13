import { createSlice } from '@reduxjs/toolkit';
import { saveUsersToStorage } from '@/lib/usersStorage';

const initialState = {
  users: [],
  loading: false,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action) {
      state.users = action.payload;
      saveUsersToStorage(state.users);
    },
    addUser(state, action) {
      state.users.push(action.payload);
      saveUsersToStorage(state.users);
    },
    updateUser(state, action) {
      const index = state.users.findIndex(
        (u) => u.id === action.payload.id
      );
      if (index !== -1) {
        state.users[index] = action.payload;
        saveUsersToStorage(state.users);
      }
    },
    deleteUser(state, action) {
      state.users = state.users.filter(
        (u) => u.id !== action.payload
      );
      saveUsersToStorage(state.users);
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const {
  setUsers,
  addUser,
  updateUser,
  deleteUser,
  setLoading,
} = usersSlice.actions;

export default usersSlice.reducer;

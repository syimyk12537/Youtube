// store/slices/uiSlice.js
import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: 'dark',
    sidebarOpen: false,
    searchQuery: '',
    currentPage: 'home'
  },
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
      document.documentElement.className = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    }
  }
});

export const { setTheme, toggleSidebar, setSearchQuery, setCurrentPage } = uiSlice.actions;
export default uiSlice.reducer;
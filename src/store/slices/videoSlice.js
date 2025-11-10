// store/slices/videoSlice.js
import { createSlice } from '@reduxjs/toolkit';

const videoSlice = createSlice({
  name: 'videos',
  initialState: {
    videos: [],
    currentVideo: null,
    searchResults: [],
    trending: [],
    gaming: [],
    news: [],
    courses: [],
    loading: false
  },
  reducers: {
    setVideos: (state, action) => {
      state.videos = action.payload;
    },
    setSearchResults: (state, action) => {
      state.searchResults = action.payload;
    },
    setCurrentVideo: (state, action) => {
      state.currentVideo = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const { setVideos, setSearchResults, setCurrentVideo, setLoading } = videoSlice.actions;
export default videoSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const PAGE_SIZE = 6;

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts",
  );
  return response.data;
});

const postSlice = createSlice({
  name: "posts",
  initialState: {
    all: [],
    visible: [],
    page: 1,
    totalPages: 0,
    loading: true,
  },
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
      const start = (state.page - 1) * PAGE_SIZE;
      state.visible = state.all.slice(start, start + PAGE_SIZE);
    },

    removePost(state, action) {
      state.all = state.all.filter((p) => p.id !== action.payload);

      const start = (state.page - 1) * PAGE_SIZE;
      state.visible = state.all.slice(start, start + PAGE_SIZE);
      state.totalPages = Math.ceil(state.all.length / PAGE_SIZE);
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchPosts.fulfilled, (state, action) => {
      state.all = action.payload;
      state.totalPages = Math.ceil(state.all.length / PAGE_SIZE);
      state.visible = state.all.slice(0, PAGE_SIZE);
    });
  },
});

export const { setPage, removePost } = postSlice.actions;
export default postSlice.reducer;

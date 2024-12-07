import { createSlice } from "@reduxjs/toolkit";
import {
  initiateSearch,
  fetchDirectoryStatus,
} from "../thunks/statusReportThunks";

const statusReportSlice = createSlice({
  name: "statusReport",
  initialState: {
    searchData: null, // Stores the id and token from POST /search
    directoryStatus: null, // Stores detailed directory results from GET /search/{id}
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Handle initiateSearch (POST /search)
      .addCase(initiateSearch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initiateSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.searchData = action.payload;
      })
      .addCase(initiateSearch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle fetchDirectoryStatus (GET /search/{id})
      .addCase(fetchDirectoryStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDirectoryStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.directoryStatus = action.payload;
      })
      .addCase(fetchDirectoryStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default statusReportSlice.reducer;

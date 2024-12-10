import { createSlice } from "@reduxjs/toolkit";
import {
  initiateSearch,
  fetchDirectoryStatuses,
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
      // Handle fetchDirectoryStatuses (GET /search/{id} for multiple directories)
      .addCase(fetchDirectoryStatuses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDirectoryStatuses.fulfilled, (state, action) => {
        state.loading = false;
        state.directoryStatus = action.payload;
      })
      .addCase(fetchDirectoryStatuses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default statusReportSlice.reducer;

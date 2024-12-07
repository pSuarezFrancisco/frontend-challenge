import { createAsyncThunk } from "@reduxjs/toolkit";
import { search, getSearchResult } from "../../api";

// Thunk for POST /search
export const initiateSearch = createAsyncThunk(
  "statusReport/initiateSearch",
  async (formData, { rejectWithValue }) => {
    try {
      const transformedData = {
        ...formData,
        zip: parseInt(formData.zip, 10) || null, // Ensure zip is a number
      };
      const data = await search(transformedData);
      return data.response.searchData; // Return id and token
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Thunk for GET /search/{id}
export const fetchDirectoryStatus = createAsyncThunk(
  "statusReport/fetchDirectoryStatus",
  async ({ id, token }, { rejectWithValue }) => {
    try {
      const data = await getSearchResult(id, token);
      return data.response.result; // Return detailed results
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

import { createAsyncThunk } from "@reduxjs/toolkit";
import { search, getSearchResult } from "../../api";
import { updateProgress, closeModal } from "../slices/modalSlice";
import { storeDirectoryResult } from "../slices/resultsSlice";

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

// Thunk for multiple GET /search/{id}
export const fetchDirectoryStatuses = createAsyncThunk(
  "statusReport/fetchDirectoryStatuses",
  async (
    { id, token, directories },
    { rejectWithValue, dispatch, getState }
  ) => {
    const controller = new AbortController();
    const { signal } = controller;

    try {
      const totalRequests = directories.length;
      let completedRequests = 0;

      const results = await Promise.all(
        directories.map(async (directory) => {
          let retries = 0;
          while (retries <= 1) {
            try {
              if (getState().modal.canceled) {
                throw new Error("Requests canceled by user");
              }
              const data = await getSearchResult(id, token, directory, signal);

              // Dispatch result storage
              dispatch(
                storeDirectoryResult({
                  directory,
                  result: data.response.result,
                })
              );

              // Update progress
              completedRequests++;
              dispatch(
                updateProgress((completedRequests / totalRequests) * 100)
              );
              break; // Exit retry loop on success
            } catch (error) {
              if (retries < 1) {
                retries++;
              } else {
                console.error(
                  `Failed to fetch data for directory: ${directory}`,
                  error
                );
                break; // Exit retry loop after max retries
              }
            }
          }
        })
      );

      dispatch(closeModal()); // Close modal after completion
      return results;
    } catch (error) {
      console.error("Error in fetching directory statuses", error);
      dispatch(closeModal()); // Ensure modal is closed on error
      return rejectWithValue(error.message);
    } finally {
      controller.abort(); // Cleanup
    }
  }
);

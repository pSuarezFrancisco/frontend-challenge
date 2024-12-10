import { createSlice } from "@reduxjs/toolkit";

const modalSlice = createSlice({
  name: "modal",
  initialState: {
    isLoading: false,
    loadingProgress: 0,
    canceled: false,
  },
  reducers: {
    openModal: (state) => {
      state.isLoading = true;
      state.canceled = false;
    },
    closeModal: (state) => {
      state.isLoading = false;
      state.loadingProgress = 0;
      state.canceled = true;
    },
    updateProgress: (state, action) => {
      state.loadingProgress = action.payload;
    },
  },
});

export const { openModal, closeModal, updateProgress } = modalSlice.actions;

export const selectIsLoading = (state) => state.modal.isLoading;
export const selectLoadingProgress = (state) => state.modal.loadingProgress;

export default modalSlice.reducer;

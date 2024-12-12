import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  phase: "PHASE_1", // App phase (PHASE_1 or PHASE_2)
  isFormVisible: false, // Form visibility state in Phase 2
};

const phaseSlice = createSlice({
  name: "phase",
  initialState,
  reducers: {
    switchToPhase2(state) {
      state.phase = "PHASE_2";
      state.isFormVisible = false; // Hide form by default in Phase 2
    },
    toggleFormVisibility(state) {
      state.isFormVisible = !state.isFormVisible;
    },
  },
});

export const { switchToPhase2, toggleFormVisibility } = phaseSlice.actions;

export const selectPhase = (state) => state.phase.phase;
export const selectIsFormVisible = (state) => state.phase.isFormVisible;

export default phaseSlice.reducer;

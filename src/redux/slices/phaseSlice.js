import { createSlice } from "@reduxjs/toolkit";

const phaseSlice = createSlice({
  name: "phase",
  initialState: "PHASE_2", // Default phase
  reducers: {
    switchToPhase1: () => "PHASE_1",
    switchToPhase2: () => "PHASE_2",
  },
});

export const { switchToPhase1, switchToPhase2 } = phaseSlice.actions;

export const selectPhase = (state) => state.phase;

export default phaseSlice.reducer;

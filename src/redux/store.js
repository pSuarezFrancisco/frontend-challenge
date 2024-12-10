import { configureStore } from "@reduxjs/toolkit";
import staticDataReducer from "./slices/staticDataSlice";
import statusReportReducer from "./slices/statusReportSlice";
import resultsReducer from "./slices/resultsSlice";
import modalReducer from "./slices/modalSlice";
import phaseReducer from "./slices/phaseSlice";

export const store = configureStore({
  reducer: {
    staticData: staticDataReducer,
    statusReport: statusReportReducer,
    results: resultsReducer,
    modal: modalReducer,
    phase: phaseReducer,
  },
});

export default store;

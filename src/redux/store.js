import { configureStore } from "@reduxjs/toolkit";
import staticDataReducer from "./slices/staticDataSlice";
import statusReportReducer from "./slices/statusReportSlice";
import resultsReducer from "./slices/resultsSlice";

export const store = configureStore({
  reducer: {
    staticData: staticDataReducer,
    statusReport: statusReportReducer,
    results: resultsReducer,
  },
});

export default store;

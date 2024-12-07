import {
  createSlice,
  createSelector,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import countryNamesData from "../../data/country_names.json";
import countriesAndDirectories from "../../data/countries_and_directories.json";
import directoryLogos from "../../data/directory_logos.json";

const initialState = {
  countryNames: countryNamesData, // Use the complete dataset
  countriesAndDirectories: {}, // Placeholder for directory data
  directoryLogos: {}, // Placeholder for logos
};

// Thunk to preload directories and logos
export const preloadStaticData = createAsyncThunk(
  "staticData/preloadStaticData",
  async () => {
    return {
      countriesAndDirectories,
      directoryLogos,
    };
  }
);

const staticDataSlice = createSlice({
  name: "staticData",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(preloadStaticData.fulfilled, (state, action) => {
      state.countriesAndDirectories = action.payload.countriesAndDirectories;
      state.directoryLogos = action.payload.directoryLogos;
    });
  },
});

// Selectors
export const selectCountryNames = (state) => state.staticData.countryNames;

export const selectCountryOptions = createSelector(
  [selectCountryNames],
  (countryNames) =>
    Object.entries(countryNames).map(([value, label]) => ({
      value,
      label,
    }))
);

export const selectCountriesAndDirectories = (state) =>
  state.staticData.countriesAndDirectories;

export const selectDirectoryLogos = (state) => state.staticData.directoryLogos;

export default staticDataSlice.reducer;

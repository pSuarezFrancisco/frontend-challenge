import { createSlice, createSelector } from "@reduxjs/toolkit";
import countriesAndDirectories from "../../data/countries_and_directories.json";
import directoryLogos from "../../data/directory_logos.json";

const initialState = {
  selectedCountry: null, // Selected country code
  directories: [], // Directories available for the selected country
  error: null, // Error state if something goes wrong
};

const resultsSlice = createSlice({
  name: "results",
  initialState,
  reducers: {
    updateSelectedCountry: (state, action) => {
      const country = action.payload;
      if (countriesAndDirectories[country]) {
        state.selectedCountry = country;
        state.directories = countriesAndDirectories[country].map(
          (directory) => ({
            name: directory,
            logo: directoryLogos[directory] || null,
          })
        );
        state.error = null; // Reset error if the country has valid directories
      } else {
        state.selectedCountry = country;
        state.directories = [];
        state.error = "No directories available for the selected country.";
      }
    },
  },
});

export const { updateSelectedCountry } = resultsSlice.actions;

// Selectors
export const selectSelectedCountry = (state) => state.results.selectedCountry;
export const selectDirectories = (state) => state.results.directories;
export const selectError = (state) => state.results.error;

export default resultsSlice.reducer;

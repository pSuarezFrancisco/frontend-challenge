import React, { useReducer, useEffect } from "react";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { selectCountryOptions } from "../../redux/slices/staticDataSlice";
import {
  updateSelectedCountry,
  selectDirectories,
  updateCompanyInfo,
  clearDirectoryResults,
} from "../../redux/slices/resultsSlice";
import {
  initiateSearch,
  fetchDirectoryStatuses,
} from "../../redux/thunks/statusReportThunks";
import { openModal, closeModal } from "../../redux/slices/modalSlice";
import { selectPhase, switchToPhase2 } from "../../redux/slices/phaseSlice";
import LoadingModal from "../LoadingModal/LoadingModal";

const initialState = {
  country: { value: "DE", label: "Germany" },
  companyName: "",
  street: "",
  zip: "",
};

const formReducer = (state, action) => {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

const Form = () => {
  const [state, dispatchLocal] = useReducer(formReducer, initialState);
  const reduxDispatch = useDispatch();
  const countryOptions = useSelector(selectCountryOptions);
  const directories = useSelector(selectDirectories);
  const phase = useSelector(selectPhase);

  useEffect(() => {
    if (phase === "PHASE_1") {
      // Update the selected country only in Phase 1
      reduxDispatch(updateSelectedCountry(state.country.value));
    }
  }, [state.country, reduxDispatch, phase]);

  const handleChange = (field, value) => {
    dispatchLocal({ type: "SET_FIELD", field, value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { country, companyName, street, zip } = state;

    try {
      // Save company details in Redux for Phase 2
      reduxDispatch(
        updateCompanyInfo({
          companyName: companyName.trim(),
          street: street.trim(),
          zip: zip.trim(),
        })
      );

      // Clear previous results before initiating a new search
      reduxDispatch(clearDirectoryResults());

      // Debugging logs
      console.log("Initiating search with form data:", {
        country: country?.value,
        name: companyName,
        street,
        zip,
      });

      // Dispatch POST /search (first endpoint)
      const result = await reduxDispatch(
        initiateSearch({
          country: country?.value,
          name: companyName.trim(),
          street: street.trim(),
          zip: zip.trim(),
        })
      ).unwrap();

      // Check if result contains valid ID and token
      console.log("Search result received:", result);

      if (result.id && result.token) {
        // Show the loading modal
        reduxDispatch(openModal());

        // Dispatch the second endpoint (loop for directories)
        await reduxDispatch(
          fetchDirectoryStatuses({
            id: result.id,
            token: result.token,
            directories: directories.map((dir) => dir.name),
          })
        );

        // Close the modal when all requests are completed
        reduxDispatch(closeModal());

        // Switch to Phase 2 after successful data fetching
        reduxDispatch(switchToPhase2());
      }
    } catch (error) {
      console.error("Error during search:", error);

      // Ensure modal is hidden in case of any error
      reduxDispatch(closeModal());
    }
  };

  const customStyles = {
    control: (base) => ({
      ...base,
      border: "1px solid #ccc",
      borderRadius: "4px",
      backgroundColor: "white",
      color: "#239fe6",
      boxShadow: "none",
      height: "30px",
      minHeight: "30px",
      width: "200px",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#239fe6",
      textAlign: "left",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#239fe6",
      textAlign: "left",
    }),
    option: (base, { isFocused }) => ({
      ...base,
      backgroundColor: isFocused ? "#e6f7ff" : "white",
      color: "#239fe6",
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "4px",
      zIndex: 100,
    }),
  };

  return (
    <div className="header">
      <LoadingModal />
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">Country</label>
          <Select
            className="dropdown"
            options={countryOptions}
            value={state.country}
            onChange={(option) => handleChange("country", option)}
            isSearchable
            styles={customStyles}
          />
        </div>
        <div className="form-group">
          <label className="label">Company Name</label>
          <input
            className="input"
            type="text"
            name="companyName"
            value={state.companyName}
            onChange={(e) => handleChange(e.target.name, e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="label">Street and Number</label>
          <input
            className="input"
            type="text"
            name="street"
            value={state.street}
            onChange={(e) => handleChange(e.target.name, e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="label">ZIP/Postcode</label>
          <input
            className="input"
            type="text"
            name="zip"
            value={state.zip}
            onChange={(e) => handleChange(e.target.name, e.target.value)}
            required
          />
        </div>
        <div className="button-group">
          <button className="button" type="submit">
            CHECK NOW
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;

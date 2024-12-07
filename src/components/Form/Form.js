import React, { useReducer, useEffect } from "react";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { selectCountryOptions } from "../../redux/slices/staticDataSlice";
import { updateSelectedCountry } from "../../redux/slices/resultsSlice";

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

  useEffect(() => {
    // Update the selected country in the results state whenever it changes
    reduxDispatch(updateSelectedCountry(state.country.value));
  }, [state.country, reduxDispatch]);

  const handleChange = (field, value) => {
    dispatchLocal({ type: "SET_FIELD", field, value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { country, companyName, street, zip } = state;

    try {
      // Dispatch POST /search to initiate the search
      const result = await reduxDispatch(
        initiateSearch({
          country: country?.value,
          name: companyName,
          street,
          zip,
        })
      ).unwrap();

      // Use id and token from the result to fetch directory status
      reduxDispatch(
        fetchDirectoryStatus({ id: result.id, token: result.token })
      );
    } catch (error) {
      console.error("Error during search:", error);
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

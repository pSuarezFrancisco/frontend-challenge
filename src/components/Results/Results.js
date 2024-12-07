import React from "react";
import { useSelector } from "react-redux";
import {
  selectDirectories,
  selectError,
} from "../../redux/slices/resultsSlice";

const Results = () => {
  const directories = useSelector(selectDirectories);
  const error = useSelector(selectError);

  return (
    <div className="results">
      {error ? (
        <div className="error-message">{error}</div>
      ) : directories.length === 0 ? (
        <p className="results-message">
          Select a country to see available directories.
        </p>
      ) : (
        <div className="logos-grid">
          {directories.map((directory) => (
            <div className="logo-item" key={directory.name}>
              {directory.logo ? (
                <img
                  src={directory.logo}
                  alt={directory.name}
                  className="logo"
                />
              ) : (
                <div className="logo-placeholder">{directory.name}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;

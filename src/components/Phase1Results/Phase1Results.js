import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  selectDirectories,
  selectError,
} from "../../redux/slices/resultsSlice";

// Utility function to format directory names
const formatDirectoryName = (name) =>
  name
    .toLowerCase()
    .replace(/_/g, " ") // Replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize each word

const Phase1Results = () => {
  const directories = useSelector(selectDirectories);
  const error = useSelector(selectError);

  // Memoized directory names
  const formattedDirectories = useMemo(
    () =>
      directories.map((directory) => ({
        ...directory,
        formattedName: formatDirectoryName(directory.name),
      })),
    [directories]
  );

  return (
    <div className="results">
      {error ? (
        <div className="error-message">{error}</div>
      ) : formattedDirectories.length === 0 ? (
        <p className="results-message">
          Select a country to see available directories.
        </p>
      ) : (
        <div className="logos-grid">
          {formattedDirectories.map((directory) => (
            <div className="logo-item" key={directory.name}>
              {directory.logo ? (
                <img
                  src={directory.logo}
                  alt={directory.formattedName}
                  className="logo"
                />
              ) : (
                <div className="logo-placeholder">
                  {directory.formattedName}
                </div>
              )}
              <p className="directory-name">{directory.formattedName}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Phase1Results;

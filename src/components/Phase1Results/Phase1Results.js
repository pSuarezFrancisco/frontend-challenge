import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { useTransition, animated } from "@react-spring/web";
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

  // Define React Spring transitions
  const transitions = useTransition(formattedDirectories, {
    from: { opacity: 0, transform: "scale(0)" },
    enter: { opacity: 1, transform: "scale(1)" },
    keys: (directory) => directory.name, // Use a unique key for each directory
  });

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
          {transitions((style, directory) => (
            <animated.div
              className="logo-item"
              style={style}
              key={directory.name}
            >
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
            </animated.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Phase1Results;

import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { selectDirectoryResults } from "../../redux/slices/resultsSlice";
import ChartSection from "../ChartSection/ChartSection";
import ResultsTable from "../ResultsTable/ResultsTable";

// Utility function to format directory names
const formatDirectoryName = (name) =>
  name
    .toLowerCase()
    .replace(/_/g, " ") // Replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize each word

const Phase2Results = () => {
  const directoryResults = useSelector(selectDirectoryResults);

  // Calculate chart data for phase 2
  const chartData = useMemo(() => {
    if (!directoryResults) return [];
    const totalDirectories = Object.keys(directoryResults).length;

    // Count the three groups
    const counts = {
      Missing: 0,
      Correct: 0,
      Incorrect: 0,
    };

    Object.values(directoryResults).forEach((result) => {
      if (result.syncStatus === "NOT_FOUND") {
        counts.Missing++;
      } else if (result.syncStatus === "FOUND") {
        counts.Correct++;
      } else {
        counts.Incorrect++;
      }
    });

    return [
      { name: "Missing", value: counts.Missing },
      { name: "Incorrect", value: counts.Incorrect },
      { name: "Correct", value: counts.Correct },
    ];
  }, [directoryResults]);

  // Format results for the table
  const formattedResults = useMemo(() => {
    if (!directoryResults) return {};
    return Object.entries(directoryResults).reduce((acc, [key, value]) => {
      acc[formatDirectoryName(key)] = value;
      return acc;
    }, {});
  }, [directoryResults]);

  return (
    <div className="results">
      <ChartSection chartData={chartData} />
      <ResultsTable directoryResults={formattedResults} />
    </div>
  );
};

export default Phase2Results;

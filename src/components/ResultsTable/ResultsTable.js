import React from "react";

const ResultsTable = ({ directoryResults }) => {
  const rows = Object.entries(directoryResults).map(([directory, result]) => ({
    directory,
    businessInfo: result.name || "Listing not found",
    hours: Array.isArray(result.openingHours)
      ? result.openingHours
          .map(
            (hour) =>
              `${hour.dayOfWeek}: ${hour.from1 || "N/A"} - ${hour.to1 || "N/A"}`
          )
          .join(", ") // Format the opening hours array into a readable string
      : "N/A",
    photos: result.photos ? `${result.photos.length} photos` : "N/A",
  }));

  return (
    <div className="results-table">
      <h2 className="results-table-title">Results</h2>
      <p>Your online business listing visibility</p>
      <table>
        <thead>
          <tr>
            <th>Directory</th>
            <th>Business Info</th>
            <th>Hours</th>
            <th>Photos</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.directory}>
              <td className="directory-cell">{row.directory}</td>
              <td
                className={`business-info-cell ${
                  row.businessInfo === "Listing not found" ? "error-cell" : ""
                }`}
              >
                {row.businessInfo}
              </td>
              <td className="hours-cell">{row.hours}</td>
              <td className="photos-cell">{row.photos}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResultsTable;

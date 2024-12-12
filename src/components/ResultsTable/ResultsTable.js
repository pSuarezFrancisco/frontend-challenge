import React, { useMemo } from "react";
import directoryLogos from "../../data/directory_logos.json"; // Import directory logos

const ResultsTable = ({ directoryResults }) => {
  const statusIcon = (status) => {
    if (status === "PRESENT") return "✔️"; // Online
    if (status === "MISSING") return "❌"; // Missing
    if (status === "NOT_APPLICABLE") return "➖"; // Not applicable
    return ""; // Default for any other status
  };

  const rows = useMemo(() => {
    const statusIcon = (status) => {
      if (status === "PRESENT") return "✔️"; // Online
      if (status === "MISSING") return "❌"; // Missing
      if (status === "NOT_APPLICABLE") return "➖"; // Not applicable
      return ""; // Default for any other status
    };

    return Object.entries(directoryResults).map(([directory, result]) => {
      const isListingNotFound =
        !result.name && !result.streetAndNo && !result.phone && !result.website;

      return {
        directory,
        logo:
          directoryLogos[result.directoryType?.replace(/\s+/g, "_")] || null,
        listingUrl: result.listingUrl || null,
        name: result.name || null,
        streetAndNo: result.streetAndNo || null,
        phone: result.phone || null,
        website: result.website || null,
        hours: isListingNotFound ? "" : statusIcon(result.openingHoursStatus),
        photos: isListingNotFound ? "" : statusIcon(result.photosStatus),
      };
    });
  }, [directoryResults]);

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
              <td className="directory-cell">
                {row.logo && (
                  <img
                    src={row.logo}
                    alt={`${row.directory} logo`}
                    className="directory-logo"
                  />
                )}
                {row.listingUrl ? (
                  <a
                    href={row.listingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directory-name-link"
                  >
                    {row.directory}
                  </a>
                ) : (
                  <span className="directory-name">{row.directory}</span>
                )}
              </td>
              <td className="business-info-cell">
                {row.name || row.streetAndNo || row.phone || row.website ? (
                  <>
                    {row.name && (
                      <div className="business-info-name">{row.name}</div>
                    )}
                    {row.streetAndNo && (
                      <div className="business-info-address">
                        {row.streetAndNo}
                      </div>
                    )}
                    {row.phone && (
                      <div className="business-info-phone">{row.phone}</div>
                    )}
                    {row.website && (
                      <a
                        href={row.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="business-info-website"
                      >
                        {row.website}
                      </a>
                    )}
                  </>
                ) : (
                  <div className="error-cell">Listing not found</div>
                )}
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

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectPhase, switchToPhase1 } from "../../redux/slices/phaseSlice";
import { selectCompanyInfo } from "../../redux/slices/resultsSlice";

const TitleSection = () => {
  const phase = useSelector(selectPhase);
  const companyInfo = useSelector(selectCompanyInfo);
  const dispatch = useDispatch();

  const handleChangeLocation = () => {
    if (phase === "PHASE_2") {
      dispatch(switchToPhase1());
    }
  };

  return (
    <div className="title-section">
      {phase === "PHASE_1" ? (
        <h1>Company Presence Check</h1>
      ) : (
        <div className="title-phase2">
          <h1>
            Your Online Presence Score for:{" "}
            <span className="location-info">
              {companyInfo?.companyName}, {companyInfo?.street},{" "}
              {companyInfo?.zip || "Unknown Location"}
            </span>
          </h1>
          <div className="action-links">
            <button className="link-button" onClick={handleChangeLocation}>
              {phase === "PHASE_2" ? "Change Location" : "Close"}
            </button>
            <a href="#" className="link-button">
              Share Result
            </a>
            <a href="#" className="link-button">
              Export as PDF
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default TitleSection;

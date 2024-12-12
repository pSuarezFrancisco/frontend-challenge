import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectPhase,
  selectIsFormVisible,
  toggleFormVisibility,
} from "../../redux/slices/phaseSlice";
import { selectCompanyInfo } from "../../redux/slices/resultsSlice";

const TitleSection = () => {
  const phase = useSelector(selectPhase);
  const isFormVisible = useSelector(selectIsFormVisible);
  const companyInfo = useSelector(selectCompanyInfo); // Fetch saved company info
  const dispatch = useDispatch();

  const handleToggleForm = () => {
    dispatch(toggleFormVisibility());
  };

  return (
    <div className="title-section">
      {phase === "PHASE_1" ? (
        <h1>Company Presence Check</h1>
      ) : (
        <div className="title-phase2">
          <h1>Your Online Presence Score for: </h1>
          <div className="title-address">
            <span className="location-info">
              {companyInfo.companyName}, {companyInfo.street}, {companyInfo.zip}
            </span>
            <button className="link-button" onClick={handleToggleForm}>
              {isFormVisible ? "Close" : "CHANGE LOCATION"}
            </button>
          </div>

          <div className="action-links">
            <a href="#" className="link-button">
              <img
                src="https://static-prod.uberall.com/assets/statusCheck/share.svg"
                alt="Share"
                className="icon"
              />
              Share Result
            </a>
            <a href="#" className="link-button">
              <img
                src="https://static-prod.uberall.com/assets/statusCheck/download.svg"
                alt="Export"
                className="icon"
              />
              Export as PDF
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default TitleSection;

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectIsLoading,
  selectLoadingProgress,
  closeModal,
} from "../../redux/slices/modalSlice";
import { selectDirectories } from "../../redux/slices/resultsSlice";

const LoadingModal = () => {
  const isLoading = useSelector(selectIsLoading);
  const loadingProgress = useSelector(selectLoadingProgress);
  const directories = useSelector(selectDirectories);
  const dispatch = useDispatch();

  if (!isLoading) return null;

  const handleCancel = () => {
    dispatch(closeModal());
  };

  return (
    <div className="loading-modal">
      <div className="loading-modal-content">
        <button className="close-button" onClick={handleCancel}>
          ×
        </button>
        <h2>Online search for your company</h2>
        <p>Please wait - this search can take up to 30 seconds</p>
        <div className="carousel-wrapper">
          <div className="carousel">
            {directories &&
              directories.length > 0 &&
              directories.map((directory, index) => (
                <img
                  key={index}
                  src={directory.logo || "/placeholder-logo.png"}
                  alt={directory.name}
                  className="carousel-logo"
                />
              ))}
          </div>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${loadingProgress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingModal;

import React, { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSprings, animated } from "@react-spring/web";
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

  const title = "Online search for your company".normalize();

  // Ref for the title container
  const titleRef = useRef(null);

  // Wave animation for the title
  const [springs, api] = useSprings(title.length, (index) => ({
    from: { y: 0 },
    to: { y: 0 },
    config: { mass: 1, tension: 120, friction: 14 },
    loop: true, // Enable infinite loop
  }));

  useEffect(() => {
    // Trigger wave effect
    api.start((index) => ({
      to: async (next) => {
        while (true) {
          await next({ y: -10 }); // Letter rises
          await next({ y: 0 }); // Letter settles back
        }
      },
      delay: index * 150, // Increased delay for smoother effect
    }));
  }, [api]);

  if (!isLoading) return null;

  const handleCancel = () => {
    dispatch(closeModal());
  };

  return (
    <div className="loading-modal">
      <div className="loading-modal-content">
        <button
          className="close-button"
          onClick={handleCancel}
          aria-label="Close Loading Modal"
        >
          ×
        </button>
        {/* Animated Title */}
        <div ref={titleRef} className="animated-title">
          {title.split("").map((letter, index) => (
            <animated.span
              key={index}
              style={{
                display: "inline-block",
                transform: springs[index].y.to((y) => `translateY(${y}px)`),
                marginRight: letter === " " ? "0.4em" : "0", // Maintain space between words
              }}
            >
              {letter}
            </animated.span>
          ))}
        </div>
        <p>
          This search can take up to 30 seconds, please distract yourself with
          the wave animation.
        </p>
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

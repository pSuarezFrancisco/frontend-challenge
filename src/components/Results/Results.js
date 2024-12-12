import React from "react";
import { useSelector } from "react-redux";
import { selectPhase } from "../../redux/slices/phaseSlice";
import Phase1Results from "../Phase1Results/Phase1Results";
import Phase2Results from "../Phase2Results/Phase2Results";

const Results = () => {
  const phase = useSelector(selectPhase);

  return (
    <>
      {phase === "PHASE_1" && <Phase1Results />}
      {phase === "PHASE_2" && <Phase2Results />}
    </>
  );
};

export default Results;

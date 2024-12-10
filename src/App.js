import React from "react";
import Form from "./components/Form/Form";
import Results from "./components/Results/Results";
import TitleSection from "./components/TitleSection/TitleSection";
import { useSelector } from "react-redux";
import { selectPhase } from "./redux/slices/phaseSlice";
import "./styles/styles.less";

const App = () => {
  const phase = useSelector(selectPhase);

  return (
    <div className="container">
      <TitleSection />
      {phase === "PHASE_1" && <Form />}
      <Results />
    </div>
  );
};

export default App;

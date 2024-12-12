import React from "react";
import Form from "./components/Form/Form";
import Results from "./components/Results/Results";
import TitleSection from "./components/TitleSection/TitleSection";
import { useSelector } from "react-redux";
import { selectPhase, selectIsFormVisible } from "./redux/slices/phaseSlice";
import "./styles/styles.less";

const App = () => {
  const phase = useSelector(selectPhase);
  const isFormVisible = useSelector(selectIsFormVisible);

  return (
    <div className="container">
      <TitleSection />
      {phase === "PHASE_1" || isFormVisible ? <Form /> : null}
      <Results />
    </div>
  );
};

export default App;

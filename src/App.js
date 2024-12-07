import React from "react";
import Form from "./components/Form/Form";
import Results from "./components/Results/Results";
import "./styles/styles.less"; // Centralized LESS styles

const App = () => {
  return (
    <div className="container">
      <h1>Company Presence Check</h1>
      <div>
        <Form />
      </div>
      <Results />
    </div>
  );
};

export default App;
